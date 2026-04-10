import Anthropic from "@anthropic-ai/sdk";

let _client: Anthropic | null = null;

function getClient(): Anthropic {
  if (!_client) {
    _client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }
  return _client;
}

export async function queryClaudeWithPrompt(prompt: string): Promise<string> {
  const response = await getClient().messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const textBlock = response.content.find((block) => block.type === "text");
  return textBlock ? textBlock.text : "";
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function queryAllPrompts(prompts: string[]): Promise<string[]> {
  const results: string[] = [];
  for (const prompt of prompts) {
    if (results.length > 0) {
      await delay(13000);
    }
    results.push(await queryClaudeWithPrompt(prompt));
  }
  return results;
}
