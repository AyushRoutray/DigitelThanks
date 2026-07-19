import { Home as HomeIcon, Grid, Lock, Power, Plug, Camera, AlertCircle, Bell, Lightbulb, ShieldCheck, ArrowRight, Wifi, CalendarDays, PiggyBank, Banknote, Receipt, Award, Music, Smartphone } from "lucide-react";
import TopHeader from "@/components/TopHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import BottomNav from "@/components/BottomNav";

const devices = [
  { id: 'contact-sensor-wifi', name: 'Contact Sensor', type: 'Wi-Fi', icon: AlertCircle },
  { id: 'lock-wifi', name: 'Lock', type: 'Wi-Fi', icon: Lock },
  { id: 'power-strip-wifi', name: 'Power Strip', type: 'Wi-Fi', icon: Plug },
  { id: 'pet-feeder-wifi', name: 'Pet Feeder', type: 'Wi-Fi', icon: Power },
  { id: 'body-fat-scale-wifi', name: 'Body Fat Scale', type: 'Wi-Fi', icon: ShieldCheck },
  { id: 'robot-vacuum-wifi', name: 'Robot Vacuum', type: 'Wi-Fi', icon: Grid },
  { id: 'alarm-wifi', name: 'Alarm', type: 'Wi-Fi', icon: Bell },
  { id: 'smart-camera-wifi', name: 'Smart Camera', type: 'Wi-Fi', icon: Camera },
  { id: 'socket-wifi', name: 'Socket', type: 'Wi-Fi', icon: Plug },
  { id: 'emergency-button-wifi', name: 'Emergency Button', type: 'Wi-Fi', icon: AlertCircle },
  { id: 'switch-wifi', name: 'Switch', type: 'Wi-Fi', icon: Power },
  { id: 'light-source-wifi', name: 'Light Source', type: 'Wi-Fi', icon: Lightbulb },
  { id: 'universal-remote-wifi', name: 'Universal Remote', type: 'Wi-Fi', icon: HomeIcon },
  { id: 'smart-doorbell-wifi', name: 'Smart Doorbell', type: 'Wi-Fi', icon: Bell },
  { id: 'oximeter-ble', name: 'Oximeter', type: 'BLE', icon: ShieldCheck },
  { id: 'lock-ble', name: 'Lock', type: 'BLE', icon: Lock },
  { id: 'window-cleaner-ble', name: 'Window Cleaner', type: 'BLE', icon: Grid },
];

const categories = [
  { id: 'all', label: 'All', icon: HomeIcon },
  { id: 'wifi', label: 'Wi-Fi', icon: Wifi },
  { id: 'postpaid', label: 'Postpaid', icon: CalendarDays },
  { id: 'loan', label: 'Instant Loan', icon: PiggyBank },
  { id: 'bank', label: 'Bank', icon: Banknote },
];

const productOffers = [
  { id: 'personal-loan', title: 'Personal Loan', badge: '₹9 Lac' },
  { id: 'insta-emi', title: 'Insta EMI Card', badge: 'Free' },
  { id: 'fixed-deposit', title: 'Fixed Deposit', badge: '8.5%' },
  { id: 'credit-score', title: 'Credit Score', badge: 'Free' },
  { id: 'wifi', title: 'Wi-Fi', badge: '₹100 Off' },
  { id: 'postpaid', title: 'Postpaid', badge: 'Best' },
];

const manageActions = [
  { id: 'recharge', label: 'Recharge', icon: Smartphone },
  { id: 'pay-bills', label: 'Pay Bills', icon: Receipt },
  { id: 'claim-otts', label: 'Claim OTTs & More', icon: Award },
  { id: 'hellotunes', label: 'Set Hellotunes', icon: Music },
  { id: 'upgrade-postpaid', label: 'Upgrade to Postpaid', icon: ArrowRight },
  { id: 'upgrade-esim', label: 'Upgrade to ESIM', icon: Smartphone },
  { id: 'top-up-data', label: 'Top up Data', icon: Wifi },
  { id: 'more', label: 'More', icon: Grid },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background pb-24">
      <TopHeader title="Manage" showProfile />

      <main className="mx-auto max-w-md px-4 py-4 space-y-4">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card key={category.id} className="rounded-[22px] p-3 text-center shadow-sm">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-[#111827]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-[10px] leading-none font-semibold uppercase tracking-[0.18em] text-muted-foreground whitespace-normal break-words">
                  {category.label}
                </p>
              </Card>
            );
          })}
        </div>

        <Card className="rounded-[28px] bg-white p-5 shadow-sm">
          <div className="space-y-4">
            <div>
              <p className="text-lg font-semibold text-foreground">Going for a short trip abroad?</p>
              <p className="mt-2 text-sm text-muted-foreground">Get a 5-day roaming pack at just ₹898</p>
            </div>
            <Button className="w-full rounded-2xl bg-[#111827] text-white hover:bg-[#111111]">Buy Roaming Pack</Button>
          </div>
        </Card>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">My Services</p>
              <h2 className="text-lg font-semibold text-foreground">Quick access</h2>
            </div>
            <button className="text-sm font-semibold text-[#5b1fef]">View All</button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Card className="rounded-[28px] p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#fef2f2] text-[#b91c1c]">
                  <Smartphone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Prepaid</p>
                  <p className="text-xs text-muted-foreground">2 GB daily data left • 5G unlimited data</p>
                </div>
              </div>
            </Card>
            <Card className="rounded-[28px] p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#eef2ff] text-[#4338ca]">
                  <PiggyBank className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Inactive Wallet</p>
                  <p className="text-xs text-muted-foreground">Wallet blocked • Upgrade Now</p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Buy DigiTel Products</h2>
            <button className="text-sm font-semibold text-[#5b1fef]">View All</button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {productOffers.map((offer) => (
              <Card key={offer.id} className="rounded-[28px] px-3 py-4 text-center shadow-sm">
                <div className="mb-3 inline-flex rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {offer.badge}
                </div>
                <p className="text-sm font-semibold text-foreground">{offer.title}</p>
              </Card>
            ))}
          </div>
        </section>


        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Manage Services</h2>
            <button className="text-sm font-semibold text-[#5b1fef]">More</button>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {manageActions.map((action) => {
              const Icon = action.icon;
              return (
                <button key={action.id} className="flex flex-col items-center rounded-[22px] bg-white p-3 text-center shadow-sm transition hover:bg-slate-50">
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-[#111827]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-medium text-foreground">{action.label}</span>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
