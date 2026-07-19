import { IndianRupee, History, Shield, Building2, CreditCard, Gift } from "lucide-react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import TopHeader from "@/components/TopHeader";
import AccountBalanceCard from "@/components/AccountBalanceCard";
import EmiCardComponent from "@/components/EmiCardComponent";
import RewardCard from "@/components/RewardCard";
import ServiceCard from "@/components/ServiceCard";
import ProductCard from "@/components/ProductCard";
import PromoBanner from "@/components/PromoBanner";
import BottomNav from "@/components/BottomNav";
import type { Account, EmiCard, Reward, CashbackOffer, Service } from "@shared/schema";

export default function PaymentsBank() {
  const [, setLocation] = useLocation();

  const { data: account, isLoading: accountLoading, isError: accountError, refetch: refetchAccount } = useQuery<Account>({
    queryKey: ['/api/account'],
  });

  const { data: emiCard, isLoading: emiLoading, isError: emiError, refetch: refetchEmi } = useQuery<EmiCard>({
    queryKey: ['/api/emi-card'],
  });

  const { data: rewards, isLoading: rewardsLoading, isError: rewardsError, refetch: refetchRewards } = useQuery<Reward[]>({
    queryKey: ['/api/rewards'],
  });

  const { data: cashbackOffers } = useQuery<CashbackOffer[]>({
    queryKey: ['/api/cashback-offers'],
  });

  const { data: services, isLoading: servicesLoading, isError: servicesError, refetch: refetchServices } = useQuery<Service[]>({
    queryKey: ['/api/services'],
  });

  const isLoading = accountLoading || emiLoading || rewardsLoading || servicesLoading;

  return (
    <div className="app-shell">
      <TopHeader 
        title="Payments Bank" 
        showBack 
        showProfile
      />

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-4 space-y-4">
        {/* Account Balance */}
        {isLoading ? (
          <Card className="soft-card h-44 animate-pulse bg-muted" />
        ) : accountError ? (
          <Card className="p-6" data-testid="error-account">
            <div className="text-center space-y-2">
              <p className="text-sm text-destructive">Failed to load account</p>
              <Button size="sm" variant="outline" onClick={() => refetchAccount()}>Retry</Button>
            </div>
          </Card>
        ) : (
          <div onClick={() => setLocation('/sweep-account')} className="cursor-pointer">
            <AccountBalanceCard
              title="SAVINGS A/c"
              balance={`₹${account?.balance || '0.00'}`}
              subtext="in your account"
              bgColor="hero-glow text-white"
            />
          </div>
        )}

        {/* EMI Card */}
        {isLoading ? (
          <Card className="p-4 h-20 animate-pulse bg-muted" />
        ) : emiError ? (
          <Card className="p-4" data-testid="error-emi">
            <div className="text-center space-y-2">
              <p className="text-xs text-destructive">Failed to load EMI card</p>
              <Button size="sm" variant="outline" onClick={() => refetchEmi()}>Retry</Button>
            </div>
          </Card>
        ) : emiCard && (
          <EmiCardComponent
            title={emiCard.title}
            description={emiCard.description}
          />
        )}

        {/* Rewards */}
        {isLoading ? (
          <Card className="p-4 h-20 animate-pulse bg-muted" />
        ) : rewardsError ? (
          <Card className="p-4" data-testid="error-rewards">
            <div className="text-center space-y-2">
              <p className="text-xs text-destructive">Failed to load rewards</p>
              <Button size="sm" variant="outline" onClick={() => refetchRewards()}>Retry</Button>
            </div>
          </Card>
        ) : rewards && rewards.length > 0 && (
          <RewardCard
            code={rewards[0].code}
            title={rewards[0].title}
            amount={`₹${rewards[0].amount}*`}
            icon={rewards[0].icon || "🎁"}
          />
        )}

        {/* Cashback Banner */}
        {cashbackOffers && cashbackOffers.length > 0 && (
          <PromoBanner 
            title={cashbackOffers[0].title}
            icon="💰"
            bgColor="bg-gradient-to-r from-green-400 to-green-500"
          />
        )}

        {/* Services */}
        <section>
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            SERVICES
          </h3>
          {isLoading ? (
            <div className="grid grid-cols-2 gap-3">
              {[...Array(4)].map((_, i) => (
                <Card key={i} className="soft-card h-24 animate-pulse bg-muted" />
              ))}
            </div>
          ) : servicesError ? (
            <Card className="p-4" data-testid="error-services">
              <div className="text-center space-y-2">
                <p className="text-xs text-destructive">Failed to load services</p>
                <Button size="sm" variant="outline" onClick={() => refetchServices()}>Retry</Button>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {services?.slice(0, 4).map((service) => {
                const iconMap: Record<string, any> = {
                  rupee: IndianRupee,
                  history: History,
                  building: Building2,
                  shield: Shield,
                };
                const Icon = iconMap[service.icon] || IndianRupee;
                return (
                  <ServiceCard key={service.id} icon={Icon} title={service.name} />
                );
              })}
            </div>
          )}
        </section>

        {/* Product Cards */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-4 flex flex-col items-center justify-center hover-elevate active-elevate-2 cursor-pointer" data-testid="card-debit">
            <CreditCard className="w-8 h-8 text-primary mb-2" />
            <p className="text-xs font-medium text-center">Debit Card</p>
          </Card>
          
          <Card className="relative p-4 flex flex-col items-center justify-center hover-elevate active-elevate-2 cursor-pointer" data-testid="card-rewards">
            <div className="absolute top-2 right-2 bg-success text-success-foreground text-xs font-semibold px-2 py-0.5 rounded">
              ₹960 cashback
            </div>
            <Gift className="w-8 h-8 text-primary mb-2" />
            <p className="text-xs font-medium text-center">Rewards 123</p>
          </Card>
          
          <Card className="p-4 flex flex-col items-center justify-center hover-elevate active-elevate-2 cursor-pointer" data-testid="card-emi">
            <CreditCard className="w-8 h-8 text-primary mb-2" />
            <p className="text-xs font-medium text-center">EMI Card</p>
          </Card>
        </div>

        {/* Shortcuts */}
        <section>
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            SHORTCUTS
          </h3>
          <Button 
            className="w-full bg-primary text-primary-foreground font-semibold"
            data-testid="button-scan-qr"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 11h8V3H3v8zm2-6h4v4H5V5zm-2 8h8v8H3v-8zm2 2v4h4v-4H5zm8-12v8h8V3h-8zm2 6V5h4v4h-4zm4 4h2v2h-2v-2zm-4 0h2v2h-2v-2zm2 2h2v2h-2v-2zm-2 2h2v2h-2v-2zm6-6h2v2h-2v-2zm0 4h2v2h-2v-2zm0 4h2v2h-2v-2z"/>
            </svg>
            SCAN ANY QR
          </Button>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
