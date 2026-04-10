"use client";

import { AnalysisResult } from "@/types";
import PriorityBadge from "./PriorityBadge";

interface ResultsTableProps {
  result: AnalysisResult;
}

export default function ResultsTable({ result }: ResultsTableProps) {
  return (
    <div className="w-full">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">
          Výsledky pro:{" "}
          <span className="text-blue-400">&quot;{result.keyword}&quot;</span>
        </h2>
        <span className="text-sm text-gray-500">
          {result.domains.length} domén | {result.totalPrompts} dotazů
        </span>
      </div>

      {result.domains.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          Nebyly nalezeny žádné domény.
        </p>
      ) : (
        <div className="overflow-x-auto border border-gray-700/50 rounded-lg backdrop-blur-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-800/60 border-b border-gray-700/50">
                <th className="text-left px-4 py-3 font-medium text-gray-300">
                  Doména
                </th>
                <th className="text-center px-4 py-3 font-medium text-gray-300">
                  Frekvence
                </th>
                <th className="text-center px-4 py-3 font-medium text-gray-300">
                  Priorita
                </th>
                <th className="text-left px-4 py-3 font-medium text-gray-300">
                  Kontext zmínky
                </th>
              </tr>
            </thead>
            <tbody>
              {result.domains.map((entry, index) => (
                <tr
                  key={entry.domain}
                  className={`border-b border-gray-800/50 ${
                    index % 2 === 0 ? "bg-gray-900/40" : "bg-gray-800/20"
                  }`}
                >
                  <td className="px-4 py-3 font-medium text-gray-100">
                    {entry.domain}
                  </td>
                  <td className="px-4 py-3 text-center text-gray-300">
                    {entry.frequency}x
                  </td>
                  <td className="px-4 py-3 text-center">
                    <PriorityBadge priority={entry.priority} />
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-xs max-w-md">
                    <p className="line-clamp-2">{entry.contexts[0]}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
