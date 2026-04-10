"use client";

const styles: Record<string, string> = {
  High: "bg-red-900/50 text-red-300 border-red-700/50",
  Medium: "bg-yellow-900/50 text-yellow-300 border-yellow-700/50",
  Low: "bg-green-900/50 text-green-300 border-green-700/50",
};

const labels: Record<string, string> = {
  High: "Vysoká",
  Medium: "Střední",
  Low: "Nízká",
};

export default function PriorityBadge({
  priority,
}: {
  priority: "High" | "Medium" | "Low";
}) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-xs font-medium rounded border ${styles[priority]}`}
    >
      {labels[priority]}
    </span>
  );
}
