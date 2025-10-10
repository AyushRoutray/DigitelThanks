import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface PromoBannerProps {
  title: string;
  icon?: string;
  bgColor?: string;
  onClick?: () => void;
}

export default function PromoBanner({ title, icon, bgColor = "bg-gradient-to-r from-green-400 to-green-500", onClick }: PromoBannerProps) {
  return (
    <Card
      className={`${bgColor} p-4 hover-elevate active-elevate-2 cursor-pointer overflow-hidden relative`}
      onClick={onClick}
      data-testid="promo-banner"
    >
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          {icon && <span className="text-2xl">{icon}</span>}
          <p className="text-sm font-semibold text-white">{title}</p>
        </div>
        <ArrowRight className="w-5 h-5 text-white" />
      </div>
    </Card>
  );
}
