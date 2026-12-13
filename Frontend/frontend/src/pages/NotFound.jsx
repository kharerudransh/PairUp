import { Link } from "react-router-dom";
import Button from "@/components/common/Button";
import PageTransition from "@/components/layout/PageTransition";
import { ROUTES } from "@/constants/routes";

const NotFound = () => {
  return (
    <PageTransition className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
        404
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-text">
        Page not found
      </h1>
      <p className="mt-2 max-w-sm text-sm text-text-muted">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link to={ROUTES.HOME} className="mt-6">
        <Button variant="secondary">Back to home</Button>
      </Link>
    </PageTransition>
  );
};

export default NotFound;
