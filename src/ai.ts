const MAX_DIFF = 12000;

interface Config {
  apiKey: string;
  baseUrl: string;
  model: string;
  lang: "en" | "zh";
}

const getConfig = (): Config => {
  const apiKey = process.env.AI_GIT_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("Set AI_GIT_KEY or OPENAI_API_KEY");

  return {
    apiKey,
    baseUrl: process.env.AI_GIT_URL || "https://api.openai.com/v1",
    model: process.env.AI_GIT_MODEL || "gpt-4o-mini",
    lang: (process.env.AI_GIT_LANG as "en" | "zh") || "en",
  };
};

const buildPrompt = (lang: "en" | "zh"): string => {
  if (lang === "zh") {
    return `你是一个 git commit message 生成器。
分析 diff 并生成简洁的 commit message，遵循 Conventional Commits 规范。
类型: feat, fix, docs, style, refactor, test, chore, perf, ci, build

规则:
- 第一行: type(scope): 简短描述 (最多50字符)
- 可选的详细说明正文
- 不要解释，只输出 commit message
- 使用中文`;
  }
  return `You are a git commit message generator.
Analyze the diff and generate a concise commit message following Conventional Commits.
Types: feat, fix, docs, style, refactor, test, chore, perf, ci, build

Rules:
- First line: type(scope): short description (max 50 chars)
- Optional body with details
- No explanations, just the message
- Use English`;
};

export const generate = async (diff: string, lang?: "en" | "zh"): Promise<string> => {
  const { apiKey, baseUrl, model, lang: configLang } = getConfig();
  const finalLang = lang || configLang;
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
        { role: "system", content: buildPrompt(finalLang) },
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
