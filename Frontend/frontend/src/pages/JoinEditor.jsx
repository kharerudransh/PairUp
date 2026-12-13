import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { joinEditor } from "@/api/editor.api";
import Button from "@/components/common/Button";
import Spinner from "@/components/common/Spinner";
import Navbar from "@/components/layout/Navbar";
import PageTransition from "@/components/layout/PageTransition";
import { getEditorPath, ROUTES } from "@/constants/routes";
import { getErrorMessage } from "@/utils/getErrorMessage";

const getFriendlyJoinError = (error) => {
  const status = error?.response?.status;
  const serverMessage = error?.response?.data?.message || "";
  const lower = serverMessage.toLowerCase();

  if (status === 403 || lower.includes("invalid invitation")) {
    return {
      title: "Invalid or expired invite link",
      description:
        "This invitation link is no longer valid. Ask your partner to share a fresh link from their editor.",
    };
  }

  if (status === 400 && lower.includes("cannot join")) {
    return {
      title: "This editor is already full",
      description:
        "PairUp workspaces support up to 2 developers at a time, and this editor already has 2 members.",
    };
  }

  if (status === 404) {
    return {
      title: "Editor not found",
      description:
        "The workspace associated with this invite link no longer exists.",
    };
  }

  return {
    title: "Unable to join editor",
    description: getErrorMessage(error, "Something went wrong while joining."),
  };
};

const JoinEditor = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const attemptedTokenRef = useRef(null);
  const isMountedRef = useRef(false);

  const [errorState, setErrorState] = useState(null);

  useEffect(() => {
    isMountedRef.current = true;

    if (!token || attemptedTokenRef.current === token) {
      return () => {
        isMountedRef.current = false;
      };
    }

    attemptedTokenRef.current = token;

    const performJoin = async () => {
      try {
        const data = await joinEditor(token);
        if (!isMountedRef.current) return;

        toast.success(data.message || "Joined editor");
        navigate(getEditorPath(data.editorId), { replace: true });
      } catch (error) {
        if (!isMountedRef.current) return;
        setErrorState(getFriendlyJoinError(error));
      }
    };

    performJoin();

    return () => {
      isMountedRef.current = false;
    };
  }, [token, navigate]);

  return (
    <PageTransition className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        {errorState ? (
          <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-danger/30 bg-danger/10 text-danger">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </div>

            <h1 className="mt-4 text-lg font-semibold tracking-tight text-text">
              {errorState.title}
            </h1>
            <p className="mt-2 text-sm text-text-muted">
              {errorState.description}
            </p>

            <Link to={ROUTES.DASHBOARD} className="mt-6 inline-block">
              <Button variant="secondary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to dashboard</span>
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center">
            <Spinner size="lg" label="Joining editor" />
            <h1 className="mt-4 text-base font-medium text-text">
              Joining workspace...
            </h1>
            <p className="mt-1 text-sm text-text-muted">
              Verifying your invitation link.
            </p>
          </div>
        )}
      </main>
    </PageTransition>
  );
};

export default JoinEditor;
