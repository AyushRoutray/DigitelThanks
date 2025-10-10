import TopHeader from "@/components/TopHeader";
import BottomNav from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { CreditCard, QrCode, Phone, Receipt } from "lucide-react";

export default function Pay() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader title="Pay" showProfile />

      <main className="max-w-md mx-auto px-4 py-4">
        <Card className="p-8">
          <div className="text-center space-y-4">
            <div className="flex justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-foreground" />
              </div>
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <QrCode className="w-6 h-6 text-foreground" />
              </div>
            </div>
            <h2 className="text-lg font-semibold text-foreground">Payment Services</h2>
            <p className="text-sm text-muted-foreground">Coming soon...</p>
          </div>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
}
