"use client";

import { useState } from "react";
import SearchForm from "@/components/SearchForm";
import ResultsTable from "@/components/ResultsTable";
import LoadingState from "@/components/LoadingState";
import ChainBackground from "@/components/ChainBackground";
import { AnalysisResult, AnalyzeResponse } from "@/types";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (keyword: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword }),
      });

      const data: AnalyzeResponse = await response.json();

      if (data.success && data.data) {
        setResult(data.data);
      } else {
        setError(data.error || "Neznámá chyba.");
      }
    } catch {
      setError("Nepodařilo se spojit se serverem.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen px-4 py-12">
      <ChainBackground />

      <div className="relative z-10 flex flex-col items-center w-full max-w-4xl gap-8">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Citation Gap Finder
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            Zjistěte, jaké zdroje AI modely vnímají jako autority pro vaše
            téma.
          </p>
        </header>

        <SearchForm onSubmit={handleAnalyze} isLoading={isLoading} />

        {isLoading && <LoadingState />}

        {error && (
          <div className="w-full max-w-2xl p-4 bg-red-950/50 border border-red-800/50 rounded-lg text-red-300 text-sm text-center">
            {error}
          </div>
        )}

        {result && <ResultsTable result={result} />}

        {!isLoading && !result && !error && (
          <div className="text-center py-8">
            <p className="text-gray-500 text-sm">
              Zadejte klíčové slovo a spusťte analýzu.
            </p>
            <p className="text-gray-600 text-xs mt-2">
              Výstupy představují percepci AI modelu, nikoli skutečné citace.
            </p>
          </div>
        )}

        <footer className="text-center text-xs text-gray-600 mt-4">
          Citation Gap Finder — AI Visibility Analýza | Výstupy jsou
          pravděpodobnostní a nereprezentují skutečnou autoritu.
        </footer>
      </div>
    </div>
  );
}
