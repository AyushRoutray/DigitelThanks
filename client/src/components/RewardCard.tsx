import { Card } from "@/components/ui/card";
import { ChevronRight, Gift } from "lucide-react";

interface RewardCardProps {
  code: string;
  title: string;
  amount: string;
  icon?: string;
  onClick?: () => void;
}

export default function RewardCard({ code, title, amount, icon, onClick }: RewardCardProps) {
  return (
    <Card
      className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 hover-elevate active-elevate-2 cursor-pointer"
      onClick={onClick}
      data-testid="reward-card"
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            {code}
          </p>
          <p className="text-sm font-medium text-foreground">{title}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            {icon ? (
              <span className="text-3xl">{icon}</span>
            ) : (
              <Gift className="w-8 h-8 text-warning" />
            )}
            <div className="absolute -bottom-1 -right-1 bg-success text-success-foreground text-xs font-bold px-1.5 py-0.5 rounded">
              {amount}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </div>
      </div>
    </Card>
  );
}
