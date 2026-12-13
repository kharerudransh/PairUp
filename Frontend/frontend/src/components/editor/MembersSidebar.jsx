import { useEffect } from "react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { AnimatePresence, motion } from "motion/react";
import { Users, X } from "lucide-react";
import Avatar from "@/components/common/Avatar";
import { fadeIn, presenceDot, slideIn } from "@/lib/motion";

const MembersListContent = ({
  members,
  currentUserEmail,
  onlineEmailSet,
  onCloseMobile,
}) => {
  const [listRef] = useAutoAnimate();

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-12 items-center justify-between border-b border-border px-4">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-text-muted" aria-hidden="true" />
          <h2 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Members
          </h2>
          <span className="rounded-md border border-border bg-surface-raised px-1.5 py-0.5 font-mono text-[11px] text-text-muted">
            {members.length}/2
          </span>
        </div>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close members sidebar"
            className="rounded-lg p-1 text-text-muted transition-colors hover:bg-surface-raised hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <ul ref={listRef} className="flex-1 space-y-2 overflow-y-auto p-3">
        {members.map((member) => {
          const emailLower = member.email?.toLowerCase() || "";
          const isMe =
            Boolean(currentUserEmail) &&
            emailLower === currentUserEmail.toLowerCase();
          const isOnline = isMe || onlineEmailSet.has(emailLower);

          return (
            <li
              key={member._id || emailLower || member.name}
              className="flex items-center justify-between gap-2.5 rounded-xl border border-border bg-background/60 p-2.5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="relative shrink-0">
                  <Avatar
                    name={member.name}
                    email={member.email}
                    size="md"
                  />
                  <AnimatePresence mode="wait" initial={false}>
                    {isOnline ? (
                      <motion.span
                        key="online"
                        variants={presenceDot}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        title="Online"
                        className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-success"
                      />
                    ) : (
                      <motion.span
                        key="offline"
                        variants={presenceDot}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        title="Offline"
                        className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-border"
                      />
                    )}
                  </AnimatePresence>
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-text">
                    {member.name}
                    {isMe && (
                      <span className="ml-1 text-xs font-normal text-text-muted">
                        (you)
                      </span>
                    )}
                  </p>
                  <p className="truncate text-xs text-text-muted">
                    {isOnline ? "Online" : "Offline"}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {members.length < 2 && (
        <div className="border-t border-border p-4">
          <p className="text-xs leading-relaxed text-text-muted">
            Waiting for a partner. Use <span className="text-text">Share</span>{" "}
            in the toolbar to copy the invite link.
          </p>
        </div>
      )}
    </div>
  );
};

const MembersSidebar = ({
  members = [],
  currentUserEmail = "",
  onlineEmailSet = new Set(),
  isMobileOpen = false,
  onCloseMobile,
}) => {
  useEffect(() => {
    if (!isMobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCloseMobile?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen, onCloseMobile]);

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        aria-label="Workspace members"
        className="hidden w-64 shrink-0 border-r border-border bg-surface lg:block"
      >
        <MembersListContent
          members={members}
          currentUserEmail={currentUserEmail}
          onlineEmailSet={onlineEmailSet}
        />
      </aside>

      {/* Mobile slide-in drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <motion.div
              variants={fadeIn}
              initial="initial"
              animate="animate"
              exit="exit"
              onClick={onCloseMobile}
              className="fixed inset-0 bg-background/75 backdrop-blur-xs"
              aria-hidden="true"
            />
            <motion.aside
              aria-label="Workspace members"
              variants={slideIn.left}
              initial="initial"
              animate="animate"
              exit="exit"
              className="relative z-10 h-full w-72 max-w-[85vw] border-r border-border bg-surface"
            >
              <MembersListContent
                members={members}
                currentUserEmail={currentUserEmail}
                onlineEmailSet={onlineEmailSet}
                onCloseMobile={onCloseMobile}
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MembersSidebar;
