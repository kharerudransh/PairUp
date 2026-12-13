import { Navigate, Outlet, useLocation } from "react-router-dom";
import Spinner from "@/components/common/Spinner";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/hooks/useAuth";

const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-text-muted">
        <Spinner size="lg" label="Checking authentication" />
      </div>
    );
  }

  if (!isAuthenticated) {
    const redirectPath = `${location.pathname}${location.search}`;
    const loginTarget = `${ROUTES.LOGIN}?redirect=${encodeURIComponent(redirectPath)}`;
    return <Navigate to={loginTarget} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
