import { Menu, QrCode } from "lucide-react";
import { Wifi, Phone, CreditCard, Briefcase, Building2, PiggyBank, Receipt } from "lucide-react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import SearchBar from "@/components/SearchBar";
import InfoCard from "@/components/InfoCard";
import ProductCard from "@/components/ProductCard";
import PromoBanner from "@/components/PromoBanner";
import BottomNav from "@/components/BottomNav";
import type { Account, ServiceStatus, Product, CashbackOffer } from "@shared/schema";
import { useMemo } from "react";

export default function Home() {
  const [, setLocation] = useLocation();

  const { data: account, isLoading: accountLoading, isError: accountError, refetch: refetchAccount } = useQuery<Account>({
    queryKey: ['/api/account'],
  });

  const { data: serviceStatus, isLoading: statusLoading, isError: statusError, refetch: refetchStatus } = useQuery<ServiceStatus>({
    queryKey: ['/api/service-status'],
  });

  const { data: products, isLoading: productsLoading, isError: productsError, refetch: refetchProducts } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const { data: cashbackOffers } = useQuery<CashbackOffer[]>({
    queryKey: ['/api/cashback-offers'],
  });

  const connectionProducts = products?.filter(p => p.category === 'connections') || [];
  const financeProducts = products?.filter(p => p.category === 'finance') || [];
  const isLoading = accountLoading || statusLoading || productsLoading;
  const hasError = accountError || statusError || productsError;

  // Show raw account balance only on Home
  const accountBalance = useMemo(() => {
    const raw = typeof account?.balance === 'string' ? account.balance : String(account?.balance ?? '0');
    const parsed = parseFloat(raw.replace(/[^0-9.\-]/g, ''));
    return Number.isFinite(parsed) ? parsed : 0;
  }, [account?.balance]);
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Top Header */}
      <header className="sticky top-0 left-0 right-0 bg-card border-b border-border z-40">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center gap-3">
            <button className="p-2 -ml-2 hover-elevate active-elevate-2 rounded-md" data-testid="button-menu">
              <Menu className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex-1">
              <SearchBar placeholder='Search "Loan"' />
            </div>
            <button className="p-2 -mr-2 hover-elevate active-elevate-2 rounded-md bg-info" data-testid="button-qr">
              <QrCode className="w-5 h-5 text-primary" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-4 space-y-4">
        {/* Services Card */}
        {isLoading ? (
          <Card className="p-4 h-20 animate-pulse bg-muted" />
        ) : statusError ? (
          <Card className="p-4" data-testid="error-service-status">
            <div className="text-center space-y-2">
              <p className="text-sm text-destructive">Failed to load service status</p>
              <Button size="sm" variant="outline" onClick={() => refetchStatus()}>Retry</Button>
            </div>
          </Card>
        ) : (
          <InfoCard
            title={`${serviceStatus?.count || 0} services`}
            subtitle={serviceStatus?.status || "no action due"}
            action="View Details"
            testId="service-status"
          />
        )}

        {/* Bank Account Card */}
        {isLoading ? (
          <Card className="p-4 h-24 animate-pulse bg-muted" />
        ) : accountError ? (
          <Card className="p-4" data-testid="error-account">
            <div className="text-center space-y-2">
              <p className="text-sm text-destructive">Failed to load account</p>
              <Button size="sm" variant="outline" onClick={() => refetchAccount()}>Retry</Button>
            </div>
          </Card>
        ) : (
          <Card className="p-4" data-testid="bank-account-card">
            <div className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  BANK ACCOUNT
                </p>
                <p className="text-lg font-semibold text-foreground">₹{account?.balance || '0.00'}</p>
              </div>
              <button 
                className="text-primary text-sm font-medium hover:underline" 
                onClick={() => setLocation('/payments-bank')}
                data-testid="link-view-account"
              >
                View Account
              </button>
            </div>
          </Card>
        )}

        {/* Wi-Fi Promo */}
        <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50" data-testid="wifi-promo">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground mb-1">Buy new Wi-Fi</p>
              <p className="text-xs text-muted-foreground mb-3">Get ₹1200 off</p>
              <Button className="w-full sm:w-auto bg-primary text-primary-foreground font-semibold" data-testid="button-order-wifi">
                ORDER NOW
              </Button>
            </div>
            <div className="text-5xl self-center sm:self-auto">📶</div>
          </div>
        </Card>

        {/* Referral Banner */}
        {cashbackOffers && cashbackOffers.length > 0 && (
          <PromoBanner 
            title={`Refer & Earn ₹${cashbackOffers[0]?.fromAmount}* Cashback!`}
            bgColor="bg-gradient-to-r from-red-500 to-red-600"
          />
        )}

        {/* Buy Airtel Products */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-foreground">Buy Airtel products</h2>
          </div>

          {/* New Connections */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground">New connections</h3>
              <button className="text-primary text-sm font-medium hover:underline" data-testid="link-view-all-connections">
                View All
              </button>
            </div>
            {isLoading ? (
              <div className="grid grid-cols-4 gap-2">
                {[...Array(4)].map((_, i) => (
                  <Card key={i} className="p-4 h-24 animate-pulse bg-muted" />
                ))}
              </div>
            ) : productsError ? (
              <Card className="p-4" data-testid="error-products">
                <div className="text-center space-y-2">
                  <p className="text-xs text-destructive">Failed to load products</p>
                  <Button size="sm" variant="outline" onClick={() => refetchProducts()}>Retry</Button>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {connectionProducts.slice(0, 4).map((product) => {
                  const iconMap: Record<string, any> = {
                    wifi: Wifi,
                    phone: Phone,
                    sim: Receipt,
                    'credit-card': CreditCard,
                  };
                  const Icon = iconMap[product.icon] || CreditCard;
                  return (
                    <ProductCard 
                      key={product.id}
                      icon={Icon} 
                      title={product.name} 
                      badge={product.badge || undefined}
                      badgeColor={(product.badgeColor as any) || undefined}
                    />
                  );
                })}
              </div>
            )}
          </div>

          {/* Airtel Finance */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground">Airtel Finance</h3>
              <button className="text-primary text-sm font-medium hover:underline" data-testid="link-view-all-finance">
                View All
              </button>
            </div>
            {isLoading ? (
              <div className="grid grid-cols-4 gap-2">
                {[...Array(4)].map((_, i) => (
                  <Card key={i} className="p-4 h-24 animate-pulse bg-muted" />
                ))}
              </div>
            ) : productsError ? (
              <Card className="p-4" data-testid="error-finance-products">
                <div className="text-center space-y-2">
                  <p className="text-xs text-destructive">Failed to load products</p>
                  <Button size="sm" variant="outline" onClick={() => refetchProducts()}>Retry</Button>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {financeProducts.slice(0, 4).map((product) => {
                  const iconMap: Record<string, any> = {
                    briefcase: Briefcase,
                    'credit-card': CreditCard,
                    'piggy-bank': PiggyBank,
                    receipt: Receipt,
                  };
                  const Icon = iconMap[product.icon] || CreditCard;
                  return (
                    <ProductCard 
                      key={product.id}
                      icon={Icon} 
                      title={product.name} 
                      badge={product.badge || undefined}
                      badgeColor={(product.badgeColor as any) || undefined}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
