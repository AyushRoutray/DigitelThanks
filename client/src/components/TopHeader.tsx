import { ArrowLeft, Search, User } from "lucide-react";
import { useLocation } from "wouter";

interface TopHeaderProps {
  title?: string;
  showBack?: boolean;
  showProfile?: boolean;
  onBack?: () => void;
}

export default function TopHeader({ 
  title, 
  showBack = false, 
  showProfile = false,
  onBack
}: TopHeaderProps) {
  const [, setLocation] = useLocation();

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }

    if (typeof window !== "undefined" && window.history.length > 1) {
      window.history.back();
      return;
    }

    setLocation("/");
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-40 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto max-w-md px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {showBack && (
              <button
                onClick={handleBack}
                data-testid="button-back"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-white text-foreground shadow-sm"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            )}
            {title && (
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">DigiTel Unitel</p>
                <h1 className="text-lg font-semibold text-foreground">{title}</h1>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-white text-foreground shadow-sm">
              <Search className="h-4 w-4" />
            </button>
            {showProfile && (
              <button
                data-testid="button-profile"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#5b1fef] to-[#ff4d67] text-white shadow-sm"
              >
                <User className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
