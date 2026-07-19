import { Home, CreditCard, ShoppingBag, HelpCircle, Lightbulb } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { id: "manage", label: "Manage", icon: Home, path: "/" },
    { id: "pay", label: "Pay", icon: CreditCard, path: "/pay" },
    { id: "shop", label: "Shop", icon: ShoppingBag, path: "/shop" },
    { id: "home", label: "Home", icon: Lightbulb, path: "/automation" },
    { id: "help", label: "Help", icon: HelpCircle, path: "/help" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/70 bg-white/85 px-2 py-2 backdrop-blur-xl">
      <div className="mx-auto max-w-md">
        <div className="flex items-center justify-around rounded-full border border-border/70 bg-[#f7f4ff] p-1 shadow-sm">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;

            return (
              <Link key={item.id} href={item.path}>
                <button
                  data-testid={`nav-${item.id}`}
                  className={`flex min-w-[64px] flex-col items-center justify-center rounded-full px-3 py-2 transition-all ${
                    isActive ? "bg-gradient-to-r from-[#5b1fef] to-[#ff4d67] text-white shadow-sm" : "text-muted-foreground"
                  }`}
                >
                  <Icon className="mb-1 h-4 w-4" />
                  <span className="text-[11px] font-medium">{item.label}</span>
                </button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
