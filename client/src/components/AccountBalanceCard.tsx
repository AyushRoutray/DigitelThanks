import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AccountBalanceCardProps {
  title: string;
  balance: string;
  subtext?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  bgColor?: string;
}

export default function AccountBalanceCard({ 
  title, 
  balance, 
  subtext,
  buttonText = "ADD MONEY",
  onButtonClick,
  bgColor = "bg-gradient-to-br from-[#5b1fef] to-[#ff4d67]"
}: AccountBalanceCardProps) {
  return (
    <Card className={`${bgColor} relative overflow-hidden p-6 text-white`} data-testid="account-balance-card">
      <div className="relative z-10">
        <p className="mb-2 text-[11px] uppercase tracking-[0.28em] text-white/80">
          {title}
        </p>
        <h2 className="mb-1 text-4xl font-bold" data-testid="balance-amount">
          {balance}
        </h2>
        {subtext && (
          <p className="mb-4 text-sm text-white/80">{subtext}</p>
        )}
        <Button
          className="mt-2 w-full rounded-2xl bg-white font-semibold text-[#5b1fef] hover:bg-white/90"
          onClick={onButtonClick}
          data-testid="button-add-money"
        >
          {buttonText}
        </Button>
      </div>
      <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-white/15" />
    </Card>
  );
}
