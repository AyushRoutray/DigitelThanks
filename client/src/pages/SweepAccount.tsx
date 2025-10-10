import { Wallet } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import TopHeader from "@/components/TopHeader";
import BottomNav from "@/components/BottomNav";
import type { Account } from "@shared/schema";

export default function SweepAccount() {
  const { data: account, isLoading, isError, refetch } = useQuery<Account>({
    queryKey: ['/api/account'],
  });
  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader title="sweep a/c facility" showBack />

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-4 space-y-4">
        {/* Balance Card */}
        {isLoading ? (
          <Card className="p-6 h-32 animate-pulse bg-muted" />
        ) : isError ? (
          <Card className="p-6" data-testid="error-account">
            <div className="text-center space-y-2">
              <p className="text-sm text-destructive">Failed to load account</p>
              <Button size="sm" variant="outline" onClick={() => refetch()}>Retry</Button>
            </div>
          </Card>
        ) : (
          <Card className="p-6 bg-gradient-to-br from-red-50 to-pink-50" data-testid="sweep-balance-card">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-primary rounded-md flex items-center justify-center flex-shrink-0">
                <Wallet className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground mb-1">
                  savings a/c balance
                </p>
                <p className="text-2xl font-bold text-foreground mb-2">
                  ₹{account?.balance || '0.00'}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  If your balances exceed INR 1.97 Lakh, the excess funds will be automatically transferred to your sweep-out account at the end of the day
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Information Section */}
        <section className="space-y-4">
          <h2 className="text-base font-semibold text-foreground">
            what is a sweep-out account?
          </h2>
          
          <div className="space-y-3">
            <div className="flex gap-2">
              <span className="text-foreground mt-0.5">•</span>
              <p className="text-sm text-foreground leading-relaxed flex-1">
                a sweep-out facility transfers the surplus money in your savings account into our trusted partner bank.
              </p>
            </div>
            
            <div className="flex gap-2">
              <span className="text-foreground mt-0.5">•</span>
              <p className="text-sm text-foreground leading-relaxed flex-1">
                it maximises your savings with higher interest rates offered by our partner bank.
              </p>
            </div>
            
            <div className="flex gap-2">
              <span className="text-foreground mt-0.5">•</span>
              <p className="text-sm text-foreground leading-relaxed flex-1">
                you have flexibility of transferring money back to your account anytime.
              </p>
            </div>
          </div>
        </section>

        {/* Spacer for button */}
        <div className="h-20" />
      </main>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-20 left-0 right-0 bg-background px-4 pb-4 pt-2">
        <div className="max-w-md mx-auto">
          <Button 
            className="w-full bg-foreground text-background hover:bg-foreground/90 font-semibold h-12"
            data-testid="button-activate-sweep"
          >
            ACTIVATE SWEEP OUT A/C NOW
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
