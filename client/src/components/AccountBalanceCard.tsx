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
  bgColor = "bg-gradient-to-br from-blue-50 to-purple-50"
}: AccountBalanceCardProps) {
  return (
    <Card className={`${bgColor} p-6 relative overflow-hidden`} data-testid="account-balance-card">
      <div className="relative z-10">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
          {title}
        </p>
        <h2 className="text-4xl font-bold text-foreground mb-1" data-testid="balance-amount">
          {balance}
        </h2>
        {subtext && (
          <p className="text-sm text-muted-foreground mb-4">{subtext}</p>
        )}
        <Button 
          className="w-full bg-foreground text-background hover:bg-foreground/90 font-semibold mt-2"
          onClick={onButtonClick}
          data-testid="button-add-money"
        >
          {buttonText}
        </Button>
      </div>
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-blue-100/50 to-transparent rounded-full -mr-16 -mb-16" />
    </Card>
  );
}
