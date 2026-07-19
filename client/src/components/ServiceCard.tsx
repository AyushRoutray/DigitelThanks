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
      className="soft-card flex min-h-[110px] flex-col items-center justify-center p-4 text-center"
      onClick={onClick}
      data-testid={`service-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f6f2ff] to-[#efe6ff] text-[#5b1fef]">
        <Icon className="h-6 w-6" />
      </div>
      <span className="text-xs text-center text-foreground font-medium leading-tight">
        {title}
      </span>
    </Card>
  );
}
