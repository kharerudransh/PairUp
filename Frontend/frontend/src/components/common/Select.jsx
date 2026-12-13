import { useId } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { slideIn } from "@/lib/motion";

const Select = ({
  label,
  options = [],
  error = "",
  id: providedId,
  className = "",
  ...props
}) => {
  const generatedId = useId();
  const selectId = providedId || generatedId;
  const errorId = `${selectId}-error`;

  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-text"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <select
          id={selectId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`h-10 w-full appearance-none rounded-xl border bg-background pl-3.5 pr-10 text-sm text-text transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-surface disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${
            error
              ? "border-danger focus:ring-danger"
              : "border-border hover:border-text-muted/40 focus:border-accent"
          } ${className}`}
          {...props}
        >
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-surface text-text"
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
          aria-hidden="true"
        />
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            key="error"
            id={errorId}
            role="alert"
            variants={slideIn.up}
            initial="initial"
            animate="animate"
            exit="exit"
            className="text-xs text-danger"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Select;
