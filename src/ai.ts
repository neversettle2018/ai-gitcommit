const MAX_DIFF = 12000;

const PROMPT = `You are a git commit message generator.
Analyze the diff and generate a concise commit message following Conventional Commits.
Types: feat, fix, docs, style, refactor, test, chore, perf, ci, build

Rules:
- First line: type(scope): short description (max 50 chars)
- Optional body with details
- No explanations, just the message
- Use the same language as the diff comments`;

interface Config {
  apiKey: string;
  baseUrl: string;
  model: string;
}

const getConfig = (): Config => {
  const apiKey = process.env.AI_GIT_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("Set AI_GIT_KEY or OPENAI_API_KEY");

  return {
    apiKey,
    baseUrl: process.env.AI_GIT_URL || "https://api.openai.com/v1",
    model: process.env.AI_GIT_MODEL || "gpt-4o-mini",
  };
};

export const generate = async (diff: string): Promise<string> => {
  const { apiKey, baseUrl, model } = getConfig();
  const content = diff.length > MAX_DIFF ? diff.slice(0, MAX_DIFF) + "\n...truncated" : diff;

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: PROMPT },
        { role: "user", content: `Diff:\n${content}` },
      ],
      max_tokens: 300,
      temperature: 0.3,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API error: ${res.status} - ${err}`);
  }

  const data = (await res.json()) as { choices: { message: { content: string } }[] };
  return data.choices[0]?.message?.content?.trim() || "chore: update files";
};
