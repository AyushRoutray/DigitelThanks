import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  icon: LucideIcon;
  title: string;
  badge?: string;
  badgeColor?: "success" | "warning" | "primary";
  onClick?: () => void;
}

export default function ProductCard({ 
  icon: Icon, 
  title, 
  badge,
  badgeColor = "warning",
  onClick 
}: ProductCardProps) {
  const badgeColorClasses = {
    success: "bg-success text-success-foreground",
    warning: "bg-warning text-warning-foreground",
    primary: "bg-primary text-primary-foreground",
  };

  return (
    <Card
      className="relative flex flex-col items-center justify-center p-4 min-h-[100px] hover-elevate active-elevate-2 cursor-pointer"
      onClick={onClick}
      data-testid={`product-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      {badge && (
        <Badge 
          className={`absolute top-2 right-2 text-xs px-2 py-0.5 ${badgeColorClasses[badgeColor]}`}
          data-testid={`badge-${title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          {badge}
        </Badge>
      )}
      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-2">
        <Icon className="w-6 h-6 text-foreground" />
      </div>
      <span className="text-xs text-center text-foreground font-medium leading-tight">
        {title}
      </span>
    </Card>
  );
}
