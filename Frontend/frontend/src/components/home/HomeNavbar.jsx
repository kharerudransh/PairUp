import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "@/components/common/BrandLogo";
import Button from "@/components/common/Button";
import Skeleton from "@/components/common/Skeleton";
import { HOME_NAV } from "@/constants/homeContent";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/hooks/useAuth";

const HomeNavbar = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-background/95 backdrop-blur-sm transition-colors duration-150 border-b ${
        hasScrolled ? "border-border" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link
            to={ROUTES.HOME}
            className="inline-flex items-center gap-2.5 rounded-lg py-1 text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <BrandLogo />
            <span className="text-base font-semibold tracking-tight">
              {HOME_NAV.brand}
            </span>
          </Link>

          <nav
            aria-label="Home sections"
            className="hidden items-center gap-6 sm:flex"
          >
            {HOME_NAV.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:underline"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          {isLoading ? (
            <div className="flex items-center gap-2.5" aria-hidden="true">
              <Skeleton className="h-8 w-16 rounded-lg" />
              <Skeleton className="h-8 w-24 rounded-lg" />
            </div>
          ) : isAuthenticated ? (
            <Link to={ROUTES.DASHBOARD}>
              <Button size="sm">{HOME_NAV.actions.openDashboard}</Button>
            </Link>
          ) : (
            <>
              <Link to={ROUTES.LOGIN}>
                <Button variant="ghost" size="sm">
                  {HOME_NAV.actions.logIn}
                </Button>
              </Link>
              <Link to={ROUTES.REGISTER}>
                <Button size="sm">{HOME_NAV.actions.getStarted}</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default HomeNavbar;
