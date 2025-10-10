import { Card } from "@/components/ui/card";
import { ChevronRight, CreditCard } from "lucide-react";

interface EmiCardComponentProps {
  title: string;
  description: string;
  onClick?: () => void;
}

export default function EmiCardComponent({ title, description, onClick }: EmiCardComponentProps) {
  return (
    <Card
      className="p-4 bg-gradient-to-br from-purple-100 to-pink-100 hover-elevate active-elevate-2 cursor-pointer"
      onClick={onClick}
      data-testid="emi-card"
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            {title}
          </p>
          <p className="text-sm font-medium text-foreground">{description}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <CreditCard className="w-12 h-12 text-primary/80" />
            <div className="absolute -top-1 -right-1 w-6 h-6">
              <span className="text-2xl">💳</span>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </div>
      </div>
    </Card>
  );
}
