import TopHeader from "@/components/TopHeader";
import BottomNav from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { HelpCircle, Phone, MessageCircle, Mail } from "lucide-react";

export default function Help() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader title="Help & Support" showProfile />

      <main className="max-w-md mx-auto px-4 py-4 space-y-4">
        <Card className="p-6">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto">
              <HelpCircle className="w-8 h-8 text-foreground" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">How can we help you?</h2>
            <p className="text-sm text-muted-foreground">Get support for your DigiTel services</p>
          </div>
        </Card>

        <div className="grid grid-cols-3 gap-3">
          <Card className="p-4 flex flex-col items-center gap-2 hover-elevate active-elevate-2 cursor-pointer">
            <Phone className="w-6 h-6 text-primary" />
            <span className="text-xs font-medium text-center">Call Us</span>
          </Card>
          <Card className="p-4 flex flex-col items-center gap-2 hover-elevate active-elevate-2 cursor-pointer">
            <MessageCircle className="w-6 h-6 text-primary" />
            <span className="text-xs font-medium text-center">Chat</span>
          </Card>
          <Card className="p-4 flex flex-col items-center gap-2 hover-elevate active-elevate-2 cursor-pointer">
            <Mail className="w-6 h-6 text-primary" />
            <span className="text-xs font-medium text-center">Email</span>
          </Card>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
