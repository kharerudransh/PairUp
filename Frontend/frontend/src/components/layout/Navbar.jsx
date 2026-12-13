import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import BrandLogo from "@/components/common/BrandLogo";
import Button from "@/components/common/Button";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      toast.success("Signed out");
      navigate(ROUTES.LOGIN, { replace: true });
    } catch {
      toast.error("Failed to sign out");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to={ROUTES.DASHBOARD}
          className="inline-flex items-center gap-2.5 rounded-lg py-1 text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <BrandLogo />
          <span className="text-base font-semibold tracking-tight">PairUp</span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-4">
          {user && (
            <div className="hidden items-center gap-2 text-sm sm:flex">
              <span className="text-text font-medium">{user.name}</span>
              <span className="text-text-muted text-xs">{user.email}</span>
            </div>
          )}

          <Button
            variant="secondary"
            size="sm"
            loading={isLoggingOut}
            onClick={handleLogout}
            aria-label="Log out"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
