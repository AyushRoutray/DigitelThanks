import { ArrowLeft, User } from "lucide-react";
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
    } else {
      setLocation("/");
    }
  };

  return (
    <header className="sticky top-0 left-0 right-0 bg-card border-b border-border z-40">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {showBack && (
              <button
                onClick={handleBack}
                data-testid="button-back"
                className="p-2 -ml-2 hover-elevate active-elevate-2 rounded-full"
              >
                <ArrowLeft className="w-5 h-5 text-foreground" />
              </button>
            )}
            {title && (
              <h1 className="text-lg font-semibold text-foreground">{title}</h1>
            )}
          </div>
          
          {showProfile && (
            <button
              data-testid="button-profile"
              className="p-2 -mr-2 hover-elevate active-elevate-2 rounded-full bg-info"
            >
              <User className="w-5 h-5 text-primary" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
