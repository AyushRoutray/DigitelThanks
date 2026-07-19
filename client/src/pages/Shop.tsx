import TopHeader from "@/components/TopHeader";
import BottomNav from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { ShoppingBag } from "lucide-react";

export default function Shop() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader title="Shop" showProfile />

      <main className="max-w-md mx-auto px-4 py-4">
        <Card className="p-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto">
              <ShoppingBag className="w-8 h-8 text-foreground" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Shop Products</h2>
            <p className="text-sm text-muted-foreground">Browse and purchase DigiTel products and services</p>
          </div>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
}
