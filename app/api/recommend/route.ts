import { z } from "zod";
import { getVenueById, venues } from "@/lib/venues";

// AI recommendations via OpenRouter (https://openrouter.ai), using a Claude model.
// The key is read from OPENROUTER_API_KEY in .env.local and never leaves the server.

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = "anthropic/claude-sonnet-5.5";
const MAX_QUERY_LENGTH = 500;
const TIMEOUT_MS = 60_000;

const RecommendationSchema = z.object({
  summary: z.string(),
  recommendations: z.array(z.object({ venueId: z.string(), reason: z.string() })),
});

// JSON Schema sent to OpenRouter so the model must answer in exactly this shape.
const RESPONSE_FORMAT = {
  type: "json_schema",
  json_schema: {
    name: "venue_recommendations",
    strict: true,
    schema: {
      type: "object",
      properties: {
        summary: {
          type: "string",
          description: "One or two friendly sentences summarising the suggestions.",
        },
        recommendations: {
          type: "array",
          description: "Up to 5 venues, best match first. Empty only if nothing fits at all.",
          items: {
            type: "object",
            properties: {
              venueId: { type: "string", description: "The exact id of a venue from the list." },
              reason: { type: "string", description: "One or two sentences on why this venue fits." },
            },
            required: ["venueId", "reason"],
            additionalProperties: false,
          },
        },
      },
      required: ["summary", "recommendations"],
      additionalProperties: false,
    },
  },
} as const;

const SYSTEM_PROMPT = `You help parents in and around Munich, Germany find places to go with young children: indoor play areas, toddler play cafés, museums and Eltern-Kind-Zentren (family centres).

Recommend venues ONLY from the list below, referring to them by their exact "id". Never invent venues. Pick up to 5, best match first. Consider the child's age, the area of Munich, budget, amenities (e.g. stroller access, changing tables, café), opening hours and MVV public transport (U-Bahn, S-Bahn, tram, bus lines and stations) when the parent mentions them.

Always try to give useful ideas. If nothing matches every wish, suggest the closest matches and say in the summary which wish they don't meet. Only return an empty list if the question has nothing to do with outings for children; then kindly explain in the summary what you can help with.

Only use the facts given for each venue. If a detail (age range, price, opening hours, walking time) is missing for a venue, do not assume or invent it. Do not state exact prices.

The parent may write in English or German; reply in the same language.

Venues (JSON):
${JSON.stringify(venues)}`;

type Failure = { error: string; status: number };

function fail(error: string, status: number): Response {
  return Response.json({ error }, { status });
}

// Map OpenRouter HTTP errors to messages a parent can act on.
function messageForStatus(status: number): Failure {
  switch (status) {
    case 401:
    case 403:
      return { error: "Ask PlayNest isn't available right now. You can still browse and filter all venues below.", status: 503 };
    case 402:
      return { error: "Ask PlayNest is paused at the moment. You can still browse and filter all venues below.", status: 503 };
    case 408:
    case 504:
      return { error: "That took too long. Please ask again – shorter questions are answered faster.", status: 504 };
    case 429:
      return { error: "Lots of questions right now. Please wait a few seconds and ask again.", status: 429 };
    default:
      return { error: "Ask PlayNest couldn't answer just now. Please ask again in a moment, or browse the venues below.", status: 502 };
  }
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { query?: unknown } | null;
  const query = typeof body?.query === "string" ? body.query.trim() : "";

  if (!query) {
    return fail("Please describe what you are looking for, e.g. your child's age and where in Munich you are.", 400);
  }
  if (query.length > MAX_QUERY_LENGTH) {
    return fail(`Please keep your question under ${MAX_QUERY_LENGTH} characters.`, 400);
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    console.error("OPENROUTER_API_KEY is not set in .env.local");
    return fail("Ask PlayNest isn't set up yet. You can still browse and filter all venues below.", 503);
  }

  let res: Response;
  try {
    res = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 16000,
        reasoning: { effort: "low", exclude: true },
        response_format: RESPONSE_FORMAT,
        // Only route to providers that support structured outputs.
        provider: { require_parameters: true },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: query },
        ],
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    console.error("OpenRouter request failed:", error);
    const f = messageForStatus(error instanceof DOMException && error.name === "TimeoutError" ? 408 : 0);
    return fail(f.error, f.status);
  }

  const data = (await res.json().catch(() => null)) as {
    error?: { code?: number; message?: string };
    choices?: { finish_reason?: string; error?: { message?: string }; message?: { content?: string | null; refusal?: string | null } }[];
  } | null;

  if (!res.ok || !data || data.error) {
    console.error(`OpenRouter error ${res.status}:`, data?.error?.message ?? "no body");
    const f = messageForStatus(data?.error?.code ?? res.status);
    return fail(f.error, f.status);
  }

  const choice = data.choices?.[0];
  if (choice?.error) {
    console.error("OpenRouter provider error:", choice.error.message);
    const f = messageForStatus(502);
    return fail(f.error, f.status);
  }
  if (choice?.finish_reason === "content_filter" || choice?.message?.refusal) {
    return fail("I can only help with ideas for outings with children in and around Munich. Try asking about a place to play, a museum or a family café.", 422);
  }

  let parsed: z.infer<typeof RecommendationSchema>;
  try {
    parsed = RecommendationSchema.parse(JSON.parse(choice?.message?.content ?? ""));
  } catch {
    console.error("Unexpected AI response format, finish_reason:", choice?.finish_reason);
    const f = messageForStatus(502);
    return fail(f.error, f.status);
  }

  // Drop any id that isn't in our dataset, and duplicates.
  const seen = new Set<string>();
  const recommendations = parsed.recommendations.filter((r) => {
    if (seen.has(r.venueId) || !getVenueById(r.venueId)) return false;
    seen.add(r.venueId);
    return true;
  });

  return Response.json({ summary: parsed.summary, recommendations });
}
