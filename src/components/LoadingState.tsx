"use client";

export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 border-4 border-gray-700 rounded-full" />
        <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin" />
      </div>
      <div className="text-center">
        <p className="text-gray-300 font-medium">Analyzuji zdroje...</p>
        <p className="text-gray-500 text-sm mt-1">
          Odesílám dotazy do AI modelu a zpracovávám odpovědi.
          <br />
          Může to trvat 1–2 minuty.
        </p>
      </div>
    </div>
  );
}
