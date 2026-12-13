import { motion } from "motion/react";
import {
  Code2,
  GitCompareArrows,
  Link2,
  Save,
  ShieldCheck,
  Users,
} from "lucide-react";
import { cardHover, staggerItem } from "@/lib/motion";

const ICON_MAP = {
  Users,
  Link2,
  Save,
  Code2,
  ShieldCheck,
  GitCompareArrows,
};

const FeatureCard = ({ icon, title, description }) => {
  const Icon = ICON_MAP[icon] || Code2;

  return (
    <motion.article
      variants={staggerItem}
      whileHover={cardHover.whileHover}
      transition={cardHover.transition}
      className="flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors duration-150 hover:border-text-muted/40"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-raised text-accent">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>

      <h3 className="mt-4 text-base font-semibold tracking-tight text-text">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-text-muted">
        {description}
      </p>
    </motion.article>
  );
};

export default FeatureCard;
