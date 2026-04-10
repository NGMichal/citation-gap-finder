import { RawMention, DomainEntry } from "@/types";

interface DomainAggregation {
  frequency: number;
  positions: number[];
  contexts: string[];
}

function calculatePriority(
  frequency: number,
  avgPosition: number,
  maxFrequency: number
): "High" | "Medium" | "Low" {
  const freqScore = frequency / maxFrequency;
  const posScore = 1 / (1 + avgPosition / 500);
  const combined = freqScore * 0.7 + posScore * 0.3;

  if (combined >= 0.5) return "High";
  if (combined >= 0.25) return "Medium";
  return "Low";
}

export function scoreDomains(mentions: RawMention[]): DomainEntry[] {
  const aggregated = new Map<string, DomainAggregation>();

  for (const mention of mentions) {
    const existing = aggregated.get(mention.domain);
    if (existing) {
      existing.frequency += 1;
      existing.positions.push(mention.position);
      if (existing.contexts.length < 3) {
        existing.contexts.push(mention.context);
      }
    } else {
      aggregated.set(mention.domain, {
        frequency: 1,
        positions: [mention.position],
        contexts: [mention.context],
      });
    }
  }

  const maxFrequency = Math.max(
    ...Array.from(aggregated.values()).map((a) => a.frequency),
    1
  );

  const entries: DomainEntry[] = Array.from(aggregated.entries()).map(
    ([domain, data]) => {
      const avgPosition =
        data.positions.reduce((sum, p) => sum + p, 0) / data.positions.length;

      return {
        domain,
        frequency: data.frequency,
        avgPosition: Math.round(avgPosition),
        priority: calculatePriority(data.frequency, avgPosition, maxFrequency),
        contexts: data.contexts,
      };
    }
  );

  entries.sort((a, b) => {
    const priorityOrder = { High: 0, Medium: 1, Low: 2 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    return b.frequency - a.frequency;
  });

  return entries;
}
