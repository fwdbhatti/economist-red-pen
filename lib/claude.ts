import Anthropic from "@anthropic-ai/sdk";

export const MODEL = process.env.ANTHROPIC_MODEL ?? "claude-opus-5-5";

/**
 * One prompt in, JSON matching `schema` out. Throws on a refusal or a cut-off
 * reply, so a failed check can never look like "no mistakes found".
 */
export async function callJson<T>(
  client: Anthropic,
  prompt: string,
  schema: Record<string, unknown>,
  effort: "low" | "medium" | "high",
): Promise<T> {
  // Streamed so long replies don't hit the HTTP timeout. If a safety
  // classifier declines the request, the API retries it on a fallback model.
  const message = await client.beta.messages
    .stream({
      model: MODEL,
      max_tokens: 64_000,
      messages: [{ role: "user", content: prompt }],
      output_config: { effort, format: { type: "json_schema", schema } },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
    })
    .finalMessage();

  if (message.stop_reason !== "end_turn") {
    throw new Error(`Claude did not finish the reply (stop reason: ${message.stop_reason}).`);
  }
  const text = message.content.map((b) => (b.type === "text" ? b.text : "")).join("");
  return JSON.parse(text) as T;
}
