import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowUpRight, Clock } from "lucide-react";
import Avatar from "@/components/common/Avatar";
import Badge from "@/components/common/Badge";
import { getLanguageMeta } from "@/constants/languages";
import { getEditorPath } from "@/constants/routes";
import { cardHover, staggerItem } from "@/lib/motion";
import { formatDate } from "@/utils/formatDate";

const EditorCard = ({ editor, currentUserEmail }) => {
  const languageMeta = getLanguageMeta(editor.language);
  const members = Array.isArray(editor.members) ? editor.members : [];
  const updatedLabel = formatDate(editor.updatedAt || editor.createdAt);

  return (
    <motion.div
      variants={staggerItem}
      whileHover={cardHover.whileHover}
      transition={cardHover.transition}
    >
      <Link
        to={getEditorPath(editor._id)}
        className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-colors duration-150 hover:border-text-muted/40 hover:bg-surface-raised/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <h2 className="line-clamp-1 text-base font-semibold tracking-tight text-text">
              {editor.title}
            </h2>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text"
              aria-hidden="true"
            />
          </div>

          <div className="mt-3 flex items-center gap-2">
            <Badge>{languageMeta.label}</Badge>
            <span className="text-xs text-text-muted">
              {members.length}/2 members
            </span>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {members.map((member) => {
              const isMe =
                Boolean(currentUserEmail) &&
                member.email?.toLowerCase() === currentUserEmail.toLowerCase();

              return (
                <div
                  key={member._id || member.email}
                  className="flex min-w-0 items-center gap-1.5"
                >
                  <Avatar
                    name={member.name}
                    email={member.email}
                    size="sm"
                  />
                  <span className="truncate text-xs text-text-muted">
                    {member.name}
                    {isMe ? " (you)" : ""}
                  </span>
                </div>
              );
            })}
          </div>

          {updatedLabel && (
            <span
              title={new Date(editor.updatedAt || editor.createdAt).toLocaleString()}
              className="inline-flex shrink-0 items-center gap-1 text-xs text-text-muted"
            >
              <Clock className="h-3 w-3" aria-hidden="true" />
              <span>{updatedLabel}</span>
            </span>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default EditorCard;
