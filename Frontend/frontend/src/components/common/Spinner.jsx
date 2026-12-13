import { Loader2 } from "lucide-react";

const SIZE_CLASSES = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-6 w-6",
};

const Spinner = ({ size = "md", className = "", label = "Loading" }) => {
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <Loader2
      aria-label={label}
      className={`animate-spin text-current ${sizeClass} ${className}`}
    />
  );
};

export default Spinner;
