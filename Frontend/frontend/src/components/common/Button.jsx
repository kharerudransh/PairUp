import { AnimatePresence, motion } from "motion/react";
import Spinner from "@/components/common/Spinner";
import { buttonTap, fadeIn } from "@/lib/motion";

const VARIANTS = {
  primary:
    "bg-accent text-text border border-accent hover:bg-accent/90",
  secondary:
    "bg-surface-raised text-text border border-border hover:border-text-muted/40 hover:bg-surface-raised/80",
  ghost:
    "bg-transparent text-text-muted border border-transparent hover:text-text hover:bg-surface-raised",
  danger:
    "bg-danger text-text border border-danger hover:bg-danger/90",
};

const SIZES = {
  sm: "h-8 px-3 text-xs rounded-lg gap-1.5",
  md: "h-10 px-4 text-sm rounded-xl gap-2",
  lg: "h-11 px-5 text-sm rounded-xl gap-2",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  ...props
}) => {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      whileHover={isDisabled ? undefined : buttonTap.whileHover}
      whileTap={isDisabled ? undefined : buttonTap.whileTap}
      transition={buttonTap.transition}
      className={`inline-flex items-center justify-center font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      <AnimatePresence mode="wait" initial={false}>
        {loading ? (
          <motion.span
            key="spinner"
            variants={fadeIn}
            initial="initial"
            animate="animate"
            exit="exit"
            className="inline-flex items-center gap-2"
          >
            <Spinner size="sm" />
            <span>{children}</span>
          </motion.span>
        ) : (
          <motion.span
            key="content"
            variants={fadeIn}
            initial="initial"
            animate="animate"
            exit="exit"
            className="inline-flex items-center gap-2"
          >
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default Button;
