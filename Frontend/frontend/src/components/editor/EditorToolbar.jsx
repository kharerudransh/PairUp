import { Link } from "react-router-dom";
import { ArrowLeft, PanelLeft } from "lucide-react";
import Badge from "@/components/common/Badge";
import ConnectionStatus from "@/components/editor/ConnectionStatus";
import { getLanguageMeta } from "@/constants/languages";
import { ROUTES } from "@/constants/routes";

const EditorToolbar = ({
  title,
  language,
  status,
  connectionError,
  onToggleSidebar,
  rightSlot = null,
}) => {
  const languageMeta = getLanguageMeta(language);

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-3 sm:px-4">
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
        {onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle members sidebar"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-raised text-text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden cursor-pointer"
          >
            <PanelLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        <Link
          to={ROUTES.DASHBOARD}
          aria-label="Back to dashboard"
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-surface-raised px-2.5 text-xs font-medium text-text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Dashboard</span>
        </Link>

        <h1 className="truncate text-sm font-semibold tracking-tight text-text sm:text-base">
          {title}
        </h1>

        <Badge className="hidden sm:inline-flex">{languageMeta.label}</Badge>
      </div>

      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
        <span className="hidden text-xs text-text-muted md:inline">
          Changes are saved automatically
        </span>

        <ConnectionStatus status={status} error={connectionError} />

        {rightSlot}
      </div>
    </header>
  );
};

export default EditorToolbar;
