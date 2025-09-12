import { Badge } from "@/components/ui/badge";

interface ScoreBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg";
}

export function ScoreBadge({ score, size = "md" }: ScoreBadgeProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Alto Match";
    if (score >= 60) return "Médio Match";
    return "Baixo Match";
  };

  const getBadgeVariant = (score: number) => {
    if (score >= 80) return "bg-green-100 text-green-800";
    if (score >= 60) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  const dotSize = size === "sm" ? "w-2 h-2" : size === "lg" ? "w-4 h-4" : "w-3 h-3";
  const textSize = size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm";

  return (
    <div className="flex items-center space-x-2">
      <div className={`${dotSize} rounded-full ${getScoreColor(score)}`} />
      <span className={`font-medium ${textSize}`}>{score}/100</span>
      <Badge className={getBadgeVariant(score)} variant="outline">
        {getScoreLabel(score)}
      </Badge>
    </div>
  );
}