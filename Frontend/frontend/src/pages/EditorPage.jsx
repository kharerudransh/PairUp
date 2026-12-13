import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { getEditorById } from "@/api/editor.api";
import Button from "@/components/common/Button";
import Spinner from "@/components/common/Spinner";
import CodeEditor from "@/components/editor/CodeEditor";
import EditorToolbar from "@/components/editor/EditorToolbar";
import MembersSidebar from "@/components/editor/MembersSidebar";
import ShareButton from "@/components/editor/ShareButton";
import PageTransition from "@/components/layout/PageTransition";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/hooks/useAuth";
import { useCollabEditor } from "@/hooks/useCollabEditor";
import { usePresence } from "@/hooks/usePresence";
import { getErrorMessage } from "@/utils/getErrorMessage";

const EditorPage = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [editorData, setEditorData] = useState(null);
  const [inviteLink, setInviteLink] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    let ignore = false;

    const loadEditor = async () => {
      try {
        const data = await getEditorById(id);
        if (!ignore) {
          setEditorData(data.editor);
          setInviteLink(data.link || "");
          setNotFound(false);
          setErrorMessage("");
        }
      } catch (error) {
        if (!ignore) {
          const status = error?.response?.status;
          if (status === 404 || status === 400) {
            setNotFound(true);
          } else {
            setErrorMessage(getErrorMessage(error, "Failed to load editor."));
          }
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    loadEditor();
    return () => {
      ignore = true;
    };
  }, [id]);

  const { status, connectionError, awareness, handleEditorMount } =
    useCollabEditor({
      editorId: editorData?._id,
      user,
      enabled: Boolean(editorData),
    });

  const { onlineUsers, onlineEmailSet } = usePresence(awareness);

  // Merge persisted members with any partner who joined live via awareness
  const members = useMemo(() => {
    const persisted = Array.isArray(editorData?.members)
      ? editorData.members
      : [];
    const knownEmails = new Set(
      persisted.map((m) => m.email?.toLowerCase()).filter(Boolean)
    );

    const liveAdditions = onlineUsers
      .filter((u) => u.email && !knownEmails.has(u.email.toLowerCase()))
      .map((u) => ({
        _id: `live-${u.email}`,
        name: u.name,
        email: u.email,
      }));

    return [...persisted, ...liveAdditions];
  }, [editorData, onlineUsers]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background text-text-muted">
        <Spinner size="lg" label="Loading workspace" />
      </div>
    );
  }

  if (notFound) {
    return (
      <PageTransition className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface text-text-muted">
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-xl font-semibold tracking-tight text-text">
          Editor not found or you don&apos;t have access
        </h1>
        <p className="mt-1.5 max-w-sm text-sm text-text-muted">
          Check the link with your partner or return to your dashboard to open
          one of your editors.
        </p>
        <Link to={ROUTES.DASHBOARD} className="mt-6">
          <Button variant="secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to dashboard</span>
          </Button>
        </Link>
      </PageTransition>
    );
  }

  if (errorMessage || !editorData) {
    return (
      <PageTransition className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
        <p className="text-sm text-danger">
          {errorMessage || "Unable to open this editor."}
        </p>
        <Link to={ROUTES.DASHBOARD} className="mt-4">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to dashboard</span>
          </Button>
        </Link>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="flex h-screen flex-col overflow-hidden bg-background">
      <EditorToolbar
        title={editorData.title}
        language={editorData.language}
        status={status}
        connectionError={connectionError}
        onToggleSidebar={() => setIsMobileSidebarOpen((prev) => !prev)}
        rightSlot={<ShareButton inviteLink={inviteLink} />}
      />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <MembersSidebar
          members={members}
          currentUserEmail={user?.email}
          onlineEmailSet={onlineEmailSet}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <CodeEditor
            language={editorData.language}
            onMount={handleEditorMount}
          />
        </main>
      </div>
    </PageTransition>
  );
};

export default EditorPage;
