export default function TrustScoreBadge({ score }: { score: number }) {
  let color = "bg-red-500";
  let label = "Low";

  if (score > 70) {
    color = "bg-green-500";
    label = "High";
  } else if (score > 40) {
    color = "bg-yellow-500";
    label = "Medium";
  }

  return (
    <div className="flex items-center gap-2">
      <div className={`w-3 h-3 rounded-full ${color}`} />
      <span className="text-sm font-medium">
        {label} Trust ({score})
      </span>
    </div>
  );
}