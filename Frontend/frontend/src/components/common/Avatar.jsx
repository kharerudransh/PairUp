import { getInitials } from "@/utils/getInitials";
import { getUserColor } from "@/utils/getUserColor";

const SIZES = {
  sm: "h-6 w-6 text-[10px]",
  md: "h-8 w-8 text-xs",
  lg: "h-9 w-9 text-xs",
};

const Avatar = ({ name = "", email = "", size = "md", className = "" }) => {
  const initials = getInitials(name || email);
  const backgroundColor = getUserColor(email || name);

  return (
    <span
      title={name || email}
      style={{ backgroundColor }}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-text select-none ${SIZES[size] || SIZES.md} ${className}`}
    >
      {initials}
    </span>
  );
};

export default Avatar;
