import { motion } from "motion/react";
import { pulseConnecting } from "@/lib/motion";

const STATUS_CONFIG = {
  connected: {
    label: "Connected",
    dotClass: "bg-success",
    textClass: "text-text-muted",
  },
  connecting: {
    label: "Connecting",
    dotClass: "bg-accent",
    textClass: "text-text-muted",
  },
  disconnected: {
    label: "Disconnected",
    dotClass: "bg-danger",
    textClass: "text-danger",
  },
};

const ConnectionStatus = ({ status = "connecting", error = "" }) => {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.connecting;
  const isConnecting = status === "connecting";

  return (
    <div
      role="status"
      aria-live="polite"
      title={error || config.label}
      className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-raised px-2.5 py-1 text-xs"
    >
      {isConnecting ? (
        <motion.span
          variants={pulseConnecting}
          animate="animate"
          className={`h-2 w-2 rounded-full ${config.dotClass}`}
          aria-hidden="true"
        />
      ) : (
        <span
          className={`h-2 w-2 rounded-full ${config.dotClass}`}
          aria-hidden="true"
        />
      )}
      <span className={`font-medium ${config.textClass}`}>{config.label}</span>
    </div>
  );
};

export default ConnectionStatus;
