import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
  primary?: boolean;
}

export function KPICard({ title, value, change, icon: Icon, primary = false }: KPICardProps) {
  const isPositive = change > 0;
  
  return (
    <Card className="ml-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold text-foreground">{value}</p>
            <p className={cn(
              "text-sm mt-1 flex items-center gap-1",
              isPositive ? "text-green-600" : "text-red-600"
            )}>
              <span className="text-xs">
                {isPositive ? "↑" : "↓"}
              </span>
              {Math.abs(change)}{typeof change === 'number' && change < 1 ? '' : '%'} vs. período anterior
            </p>
          </div>
          <div className={cn(
            "w-12 h-12 rounded-lg flex items-center justify-center",
            primary ? "ml-yellow" : "ml-blue-bg"
          )}>
            <Icon className={cn(
              "text-xl h-6 w-6",
              primary ? "text-black" : "text-white"
            )} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
