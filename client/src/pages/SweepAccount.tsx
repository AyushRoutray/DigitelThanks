import { Wallet, Plus, Trash2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import TopHeader from "@/components/TopHeader";
import BottomNav from "@/components/BottomNav";
import type { Account } from "@shared/schema";
import { useMemo, useState } from "react";

export default function SweepAccount() {
  const { data: account, isLoading, isError, refetch } = useQuery<Account>({
    queryKey: ['/api/account'],
  });
  const [expenses, setExpenses] = useState<Array<{ id: string; name: string; amount: number }>>([
    { id: 'rent', name: 'room rent', amount: 2000 },
    { id: 'electricity', name: 'electricity bill', amount: 1500 },
    { id: 'food', name: 'fooding', amount: 3000 },
  ]);

  const accountBalance = useMemo(() => {
    const raw = typeof account?.balance === 'string' ? account.balance : String(account?.balance ?? '0');
    const parsed = parseFloat(raw.replace(/[^0-9.\-]/g, ''));
    return Number.isFinite(parsed) ? parsed : 0;
  }, [account?.balance]);

  const totalExpenses = useMemo(() => {
    return expenses.reduce((sum, e) => sum + (Number.isFinite(e.amount) ? e.amount : 0), 0);
  }, [expenses]);

  const remaining = useMemo(() => accountBalance - totalExpenses, [accountBalance, totalExpenses]);

  function updateExpenseName(id: string, name: string) {
    setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, name } : e)));
  }

  function updateExpenseAmount(id: string, amountStr: string) {
    const value = parseFloat(amountStr.replace(/[^0-9.\-]/g, ''));
    setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, amount: Number.isFinite(value) ? value : 0 } : e)));
  }

  function addExpense() {
    const newId = `new-${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`;
    setExpenses((prev) => [...prev, { id: newId, name: 'new expense', amount: 0 }]);
  }

  function removeExpense(id: string) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }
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
                <p className="text-2xl font-bold text-foreground mb-1">
                  ₹{remaining.toFixed(2)}
                </p>
                <p className="text-[11px] text-muted-foreground mb-2">
                  base ₹{accountBalance.toFixed(2)} − expenses ₹{totalExpenses.toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  If your balances exceed INR 1.97 Lakh, the excess funds will be automatically transferred to your sweep-out account at the end of the day
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Expenses Section */}
        <section className="space-y-3" data-testid="expenses-section">
          <h2 className="text-base font-semibold text-foreground">monthly expenses</h2>
          <Card className="p-4">
            <div className="space-y-3">
              {expenses.map((exp) => (
                <div key={exp.id} className="flex items-center gap-2">
                  <input
                    value={exp.name}
                    onChange={(e) => updateExpenseName(exp.id, e.target.value)}
                    className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <div className="flex items-center gap-1">
                    <span className="text-sm text-muted-foreground">₹</span>
                    <input
                      value={Number.isFinite(exp.amount) ? String(exp.amount) : ''}
                      inputMode="decimal"
                      onChange={(e) => updateExpenseAmount(exp.id, e.target.value)}
                      className="w-28 rounded-md border border-input bg-background px-3 py-2 text-sm text-right focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <Button variant="outline" size="icon" className="h-9 w-9" onClick={() => removeExpense(exp.id)} aria-label="remove expense">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <div className="flex justify-between items-center pt-2 border-t border-border">
                <Button onClick={addExpense} variant="outline" className="gap-2">
                  <Plus className="h-4 w-4" /> Add expense
                </Button>
                <div className="text-sm">
                  <span className="text-muted-foreground mr-2">total:</span>
                  <span className="font-medium">₹{totalExpenses.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-4" data-testid="remaining-savings">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">remaining savings after expenses</p>
              <p className={remaining < 0 ? "text-destructive font-semibold" : "text-foreground font-semibold"}>
                ₹{remaining.toFixed(2)}
              </p>
            </div>
          </Card>
        </section>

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
