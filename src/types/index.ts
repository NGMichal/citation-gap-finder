export interface DomainEntry {
  domain: string;
  frequency: number;
  avgPosition: number;
  priority: "High" | "Medium" | "Low";
  contexts: string[];
}

export interface AnalysisResult {
  keyword: string;
  domains: DomainEntry[];
  totalPrompts: number;
  timestamp: string;
}

export interface RawMention {
  domain: string;
  context: string;
  position: number;
}

export interface AnalyzeRequest {
  keyword: string;
}

export interface AnalyzeResponse {
  success: boolean;
  data?: AnalysisResult;
  error?: string;
}
