
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: LucideIcon;
  description: string;
};

export default function StatCard({
  title,
  value,
  change,
  positive,
  icon: Icon,
  description,
}: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className="stat-icon"><Icon size={19} /></div>
      </div>

      <div className="stat-value">{value}</div>

      <div className="stat-footer">
        <span className={`stat-change ${positive ? "positive" : "negative"}`}>
          {positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {change}
        </span>
        <span className="stat-description">{description}</span>
      </div>
    </div>
  );
}
