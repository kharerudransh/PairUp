import { useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import Spinner from "@/components/common/Spinner";
import AuthLayout from "@/components/layout/AuthLayout";
import { getSafeRedirect, ROUTES } from "@/constants/routes";
import { useAuth } from "@/hooks/useAuth";
import { formShake, slideIn } from "@/lib/motion";
import { getErrorMessage, getFieldErrors } from "@/utils/getErrorMessage";
import { validateAuthFields } from "@/utils/validateAuth";

const Register = () => {
  const { isAuthenticated, isLoading, register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const rawRedirect = searchParams.get("redirect");
  const redirectTarget = getSafeRedirect(rawRedirect);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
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
    const errors = validateAuthFields(formData, { requireName: true });

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setIsShaking(true);
      return;
    }

    setIsSubmitting(true);
    setServerError("");

    try {
      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });
      toast.success("Account created");
      navigate(redirectTarget, { replace: true });
    } catch (error) {
      const apiFieldErrors = getFieldErrors(error);
      if (Object.keys(apiFieldErrors).length > 0) {
        setFieldErrors(apiFieldErrors);
      }
      setServerError(getErrorMessage(error, "Unable to create account"));
      setIsShaking(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const loginHref = rawRedirect
    ? `${ROUTES.LOGIN}?redirect=${encodeURIComponent(rawRedirect)}`
    : ROUTES.LOGIN;

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start a shared workspace with a teammate."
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
          label="Name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Ada Lovelace"
          value={formData.name}
          onChange={handleChange}
          error={fieldErrors.name}
          disabled={isSubmitting}
        />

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
          autoComplete="new-password"
          placeholder="At least 6 characters"
          helperText="Minimum 6 characters."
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
          Create account
        </Button>
      </motion.form>

      <p className="mt-6 text-center text-sm text-text-muted">
        Already have an account?{" "}
        <Link
          to={loginHref}
          className="font-medium text-accent transition-colors hover:text-accent/80 focus-visible:outline-none focus-visible:underline"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
