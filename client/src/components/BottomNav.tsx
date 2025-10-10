import { Home, CreditCard, ShoppingBag, HelpCircle } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { id: "manage", label: "Manage", icon: Home, path: "/" },
    { id: "pay", label: "Pay", icon: CreditCard, path: "/pay" },
    { id: "shop", label: "Shop", icon: ShoppingBag, path: "/shop" },
    { id: "help", label: "Help", icon: HelpCircle, path: "/help" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="max-w-md mx-auto px-2">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            
            return (
              <Link key={item.id} href={item.path}>
                <button
                  data-testid={`nav-${item.id}`}
                  className="flex flex-col items-center justify-center py-2 px-4 min-w-[60px] relative hover-elevate active-elevate-2"
                >
                  <Icon
                    className={`w-5 h-5 mb-1 ${
                      isActive ? "text-primary" : "text-muted-foreground"
                    }`}
                  />
                  <span
                    className={`text-xs ${
                      isActive ? "text-primary font-medium" : "text-muted-foreground"
                    }`}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
