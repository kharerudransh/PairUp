import { AnimatePresence, motion } from "motion/react";
import { Check, Share2 } from "lucide-react";
import { toast } from "sonner";
import Button from "@/components/common/Button";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { scaleIn } from "@/lib/motion";

const ShareButton = ({ inviteLink }) => {
  const { copied, copy } = useCopyToClipboard(2000);

  const handleShare = async () => {
    if (!inviteLink) return;
    const success = await copy(inviteLink);
    if (success) {
      toast.success("Link copied");
    } else {
      toast.error("Failed to copy invite link");
    }
  };

  return (
    <Button
      variant={copied ? "secondary" : "primary"}
      size="sm"
      disabled={!inviteLink}
      onClick={handleShare}
      aria-label={copied ? "Invite link copied" : "Copy invite link"}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            variants={scaleIn}
            initial="initial"
            animate="animate"
            exit="exit"
            className="inline-flex items-center gap-1.5 text-success"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copied</span>
          </motion.span>
        ) : (
          <motion.span
            key="share"
            variants={scaleIn}
            initial="initial"
            animate="animate"
            exit="exit"
            className="inline-flex items-center gap-1.5"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Share</span>
          </motion.span>
        )}
      </AnimatePresence>
    </Button>
  );
};

export default ShareButton;
