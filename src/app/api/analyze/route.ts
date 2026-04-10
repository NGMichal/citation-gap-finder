import { config } from "dotenv";
config({ path: ".env.local", override: true });
config({ path: ".env", override: true });
import { NextRequest, NextResponse } from "next/server";
import { generatePromptVariants } from "@/lib/prompts";
import { queryAllPrompts } from "@/lib/claude";
import { extractAllMentions } from "@/lib/extractor";
import { scoreDomains } from "@/lib/scoring";
import { AnalyzeRequest, AnalyzeResponse } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body: AnalyzeRequest = await request.json();

    if (!body.keyword || body.keyword.trim().length === 0) {
      return NextResponse.json<AnalyzeResponse>(
        { success: false, error: "Klíčové slovo je povinné." },
        { status: 400 }
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    console.log("ANTHROPIC_API_KEY present:", !!apiKey, "length:", apiKey?.length);
    if (!apiKey) {
      return NextResponse.json<AnalyzeResponse>(
        { success: false, error: "API klíč není nakonfigurován." },
        { status: 500 }
      );
    }

    const keyword = body.keyword.trim();
    const prompts = generatePromptVariants(keyword);
    const responses = await queryAllPrompts(prompts);
    const mentions = extractAllMentions(responses);
    const domains = scoreDomains(mentions);

    return NextResponse.json<AnalyzeResponse>({
      success: true,
      data: {
        keyword,
        domains,
        totalPrompts: prompts.length,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json<AnalyzeResponse>(
      {
        success: false,
        error: "Při analýze došlo k chybě. Zkuste to prosím znovu.",
      },
      { status: 500 }
    );
  }
}
