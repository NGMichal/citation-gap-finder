import { RawMention } from "@/types";

const DOMAIN_REGEX =
  /(?:^|[\s,;()\[\]|–—])(?:https?:\/\/)?(?:www\.)?([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z]{2,})+)/g;

const IGNORED_DOMAINS = new Set([
  "example.com",
  "example.org",
  "example.net",
  "e.g",
  "i.e",
  "etc.com",
]);

function normalizeDomain(domain: string): string {
  return domain.toLowerCase().replace(/^www\./, "");
}

function extractContext(text: string, matchIndex: number): string {
  const start = Math.max(0, matchIndex - 80);
  const end = Math.min(text.length, matchIndex + 120);
  let context = text.slice(start, end).trim();
  if (start > 0) context = "..." + context;
  if (end < text.length) context = context + "...";
  return context;
}

export function extractMentionsFromResponse(
  responseText: string
): RawMention[] {
  const mentions: RawMention[] = [];
  const lines = responseText.split("\n");
  let globalPosition = 0;

  for (const line of lines) {
    let match: RegExpExecArray | null;
    const regex = new RegExp(DOMAIN_REGEX.source, "g");

    while ((match = regex.exec(line)) !== null) {
      const domain = normalizeDomain(match[1]);

      if (IGNORED_DOMAINS.has(domain)) continue;
      if (domain.length < 6) continue;
      const namePart = domain.split(".")[0];
      if (namePart.length < 3) continue;

      mentions.push({
        domain,
        context: extractContext(responseText, globalPosition + match.index),
        position: globalPosition + match.index,
      });
    }

    globalPosition += line.length + 1;
  }

  return mentions;
}

export function extractAllMentions(responses: string[]): RawMention[] {
  return responses.flatMap((response) => extractMentionsFromResponse(response));
}
