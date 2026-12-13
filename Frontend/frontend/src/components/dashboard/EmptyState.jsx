import { motion } from "motion/react";
import { Code2, Plus } from "lucide-react";
import Button from "@/components/common/Button";
import { fadeUp } from "@/lib/motion";

const EmptyState = ({ onCreateClick }) => {
  return (
    <motion.div
      variants={fadeUp}
      initial="initial"
      animate="animate"
      className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface px-6 py-16 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-raised text-accent">
        <Code2 className="h-6 w-6" aria-hidden="true" />
      </div>

      <h2 className="mt-4 text-lg font-semibold tracking-tight text-text">
        No editors yet
      </h2>
      <p className="mt-1.5 max-w-sm text-sm text-text-muted">
        Create your first editor and share its invite link to code together in
        real time.
      </p>

      <Button onClick={onCreateClick} className="mt-6">
        <Plus className="h-4 w-4" aria-hidden="true" />
        <span>New editor</span>
      </Button>
    </motion.div>
  );
};

export default EmptyState;
