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
      className="soft-card relative flex min-h-[120px] flex-col items-center justify-center p-4 text-center"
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
      <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f6f2ff] to-[#efe6ff] text-[#5b1fef]">
        <Icon className="h-6 w-6" />
      </div>
      <span className="text-xs font-semibold leading-tight text-foreground">
        {title}
      </span>
    </Card>
  );
}
