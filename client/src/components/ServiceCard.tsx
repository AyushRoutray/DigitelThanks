import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  onClick?: () => void;
}

export default function ServiceCard({ icon: Icon, title, onClick }: ServiceCardProps) {
  return (
    <Card
      className="flex flex-col items-center justify-center p-4 min-h-[100px] hover-elevate active-elevate-2 cursor-pointer"
      onClick={onClick}
      data-testid={`service-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-2">
        <Icon className="w-6 h-6 text-foreground" />
      </div>
      <span className="text-xs text-center text-foreground font-medium leading-tight">
        {title}
      </span>
    </Card>
  );
}
