import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TimelineItemProps {
  title: string;
  description: string;
  time: string;
  priority: "high" | "medium" | "low";
  icon: LucideIcon;
  onClick?: () => void;
}

export function TimelineItem({ title, description, time, priority, icon: Icon, onClick }: TimelineItemProps) {
  const priorityColors = {
    high: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800", 
    low: "bg-gray-100 text-gray-800",
  };

  const iconColors = {
    high: "ml-yellow",
    medium: "bg-blue-500",
    low: "bg-red-500",
  };

  return (
    <div 
      className={cn(
        "flex items-start space-x-3 p-3 rounded-lg transition-colors",
        onClick && "hover:bg-accent cursor-pointer"
      )}
      onClick={onClick}
      data-testid={`timeline-item-${priority}`}
    >
      <div className={cn(
        "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
        iconColors[priority]
      )}>
        <Icon className={cn(
          "text-sm h-4 w-4",
          priority === "high" ? "text-black" : "text-white"
        )} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
        <p className="text-xs text-muted-foreground mt-1">{time}</p>
      </div>
      <Badge className={cn("text-xs", priorityColors[priority])}>
        {priority === "high" ? "Alta" : priority === "medium" ? "Média" : "Baixa"}
      </Badge>
    </div>
  );
}
