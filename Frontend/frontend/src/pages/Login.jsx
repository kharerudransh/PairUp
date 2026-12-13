import { useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { getGoogleAuthUrl } from "@/api/auth.api";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import Spinner from "@/components/common/Spinner";
import AuthLayout from "@/components/layout/AuthLayout";
import { getSafeRedirect, ROUTES } from "@/constants/routes";
import { useAuth } from "@/hooks/useAuth";
import { buttonTap, formShake, slideIn } from "@/lib/motion";
import { getErrorMessage, getFieldErrors } from "@/utils/getErrorMessage";
import { validateAuthFields } from "@/utils/validateAuth";

const Login = () => {
  const { isAuthenticated, isLoading, login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const rawRedirect = searchParams.get("redirect");
  const redirectTarget = getSafeRedirect(rawRedirect);

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-text-muted">
        <Spinner size="lg" label="Checking session" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={redirectTarget} replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (serverError) {
      setServerError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateAuthFields(formData);

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setIsShaking(true);
      return;
    }

    setIsSubmitting(true);
    setServerError("");

    try {
      await login({
        email: formData.email.trim(),
        password: formData.password,
      });
      toast.success("Signed in");
      navigate(redirectTarget, { replace: true });
    } catch (error) {
      const apiFieldErrors = getFieldErrors(error);
      if (Object.keys(apiFieldErrors).length > 0) {
        setFieldErrors(apiFieldErrors);
      }
      setServerError(getErrorMessage(error, "Invalid credentials"));
      setIsShaking(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const registerHref = rawRedirect
    ? `${ROUTES.REGISTER}?redirect=${encodeURIComponent(rawRedirect)}`
    : ROUTES.REGISTER;

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to pair-program in real time."
    >
      <motion.form
        noValidate
        onSubmit={handleSubmit}
        variants={formShake}
        animate={isShaking ? "shake" : "idle"}
        onAnimationComplete={() => setIsShaking(false)}
        className="space-y-4"
      >
        <AnimatePresence mode="wait">
          {serverError && (
            <motion.div
              key="server-error"
              role="alert"
              variants={slideIn.up}
              initial="initial"
              animate="animate"
              exit="exit"
              className="rounded-xl border border-danger/40 bg-danger/10 px-3.5 py-2.5 text-sm text-danger"
            >
              {serverError}
            </motion.div>
          )}
        </AnimatePresence>

        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          error={fieldErrors.email}
          disabled={isSubmitting}
        />

        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
          error={fieldErrors.password}
          disabled={isSubmitting}
        />

        <Button
          type="submit"
          loading={isSubmitting}
          className="w-full"
        >
          Sign in
        </Button>
      </motion.form>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-text-muted">or</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <motion.a
        href={getGoogleAuthUrl()}
        whileHover={buttonTap.whileHover}
        whileTap={buttonTap.whileTap}
        transition={buttonTap.transition}
        className="flex h-10 w-full items-center justify-center gap-2.5 rounded-xl border border-border bg-surface-raised px-4 text-sm font-medium text-text transition-colors duration-150 hover:border-text-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
          />
        </svg>
        <span>Continue with Google</span>
      </motion.a>

      <p className="mt-6 text-center text-sm text-text-muted">
        Don&apos;t have an account?{" "}
        <Link
          to={registerHref}
          className="font-medium text-accent transition-colors hover:text-accent/80 focus-visible:outline-none focus-visible:underline"
        >
          Create one
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
