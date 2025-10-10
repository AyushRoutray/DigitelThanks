import { Card } from "@/components/ui/card";
import { LucideIcon, ChevronRight } from "lucide-react";

interface InfoCardProps {
  icon?: LucideIcon;
  iconBg?: string;
  title: string;
  subtitle?: string;
  description?: string;
  action?: string;
  onClick?: () => void;
  testId?: string;
}

export default function InfoCard({ 
  icon: Icon, 
  iconBg = "bg-primary",
  title, 
  subtitle,
  description,
  action,
  onClick,
  testId = "info-card"
}: InfoCardProps) {
  return (
    <Card
      className="p-4 hover-elevate active-elevate-2 cursor-pointer"
      onClick={onClick}
      data-testid={testId}
    >
      <div className="flex items-start gap-3">
        {Icon && (
          <div className={`w-10 h-10 rounded-md ${iconBg} flex items-center justify-center flex-shrink-0`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-foreground mb-0.5">{title}</h3>
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
          {description && (
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          )}
          {action && (
            <button className="text-sm text-primary font-medium mt-2 hover:underline" data-testid={`${testId}-action`}>
              {action}
            </button>
          )}
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
      </div>
    </Card>
  );
}
