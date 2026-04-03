import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
  change?: number; // % change
  changeLabel?: string;
  description?: string;
}

export function StatsCard({
  title,
  value,
  icon: Icon,
  iconColor = "text-indigo-600",
  iconBg = "bg-indigo-50",
  change,
  changeLabel,
  description,
}: StatsCardProps) {
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
        </div>
        <div className={cn("p-2.5 rounded-lg", iconBg)}>
          <Icon size={20} className={iconColor} />
        </div>
      </div>

      {(change !== undefined || description) && (
        <div className="mt-3 flex items-center gap-1.5">
          {change !== undefined && (
            <>
              {isPositive && (
                <TrendingUp size={14} className="text-emerald-500" />
              )}
              {isNegative && (
                <TrendingDown size={14} className="text-red-500" />
              )}
              {!isPositive && !isNegative && (
                <Minus size={14} className="text-slate-400" />
              )}
              <span
                className={cn(
                  "text-sm font-semibold",
                  isPositive && "text-emerald-600",
                  isNegative && "text-red-600",
                  !isPositive && !isNegative && "text-slate-500"
                )}
              >
                {isPositive ? "+" : ""}
                {change}%
              </span>
            </>
          )}
          {changeLabel && (
            <span className="text-sm text-slate-400">{changeLabel}</span>
          )}
          {description && !changeLabel && (
            <span className="text-sm text-slate-400">{description}</span>
          )}
        </div>
      )}
    </div>
  );
}
