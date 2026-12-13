import { useEffect, useState } from "react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { motion } from "motion/react";
import { Plus, RefreshCw } from "lucide-react";
import { getMyEditors } from "@/api/editor.api";
import Button from "@/components/common/Button";
import Skeleton from "@/components/common/Skeleton";
import EditorCard from "@/components/dashboard/EditorCard";
import EmptyState from "@/components/dashboard/EmptyState";
import NewEditorModal from "@/components/dashboard/NewEditorModal";
import Navbar from "@/components/layout/Navbar";
import PageTransition from "@/components/layout/PageTransition";
import { useAuth } from "@/hooks/useAuth";
import { stagger } from "@/lib/motion";
import { getErrorMessage } from "@/utils/getErrorMessage";

const DashboardSkeleton = () => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: 6 }).map((_, index) => (
      <div
        key={index}
        className="rounded-2xl border border-border bg-surface p-5"
      >
        <Skeleton className="h-5 w-3/4" />
        <div className="mt-3 flex items-center gap-2">
          <Skeleton className="h-5 w-20 rounded-lg" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-4 w-24" />
          </div>
          <Skeleton className="h-4 w-14" />
        </div>
      </div>
    ))}
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const [gridRef] = useAutoAnimate();

  const [editors, setEditors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    let ignore = false;

    const fetchInitialEditors = async () => {
      try {
        const data = await getMyEditors();
        if (!ignore) {
          setEditors(Array.isArray(data.editors) ? data.editors : []);
          setErrorMessage("");
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(
            getErrorMessage(error, "Failed to load your editors.")
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchInitialEditors();
    return () => {
      ignore = true;
    };
  }, []);

  const handleRetry = async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const data = await getMyEditors();
      setEditors(Array.isArray(data.editors) ? data.editors : []);
    } catch (error) {
      setErrorMessage(getErrorMessage(error, "Failed to load your editors."));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageTransition className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-text">
              Your editors
            </h1>
            <p className="mt-1 text-sm text-text-muted">
              Open a workspace or create a new session for two developers.
            </p>
          </div>

          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New editor</span>
          </Button>
        </div>

        {isLoading ? (
          <DashboardSkeleton />
        ) : errorMessage ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface px-6 py-12 text-center">
            <p className="text-sm text-danger">{errorMessage}</p>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleRetry}
              className="mt-4"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Try again</span>
            </Button>
          </div>
        ) : editors.length === 0 ? (
          <EmptyState onCreateClick={() => setIsModalOpen(true)} />
        ) : (
          <motion.div
            ref={gridRef}
            variants={stagger}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {editors.map((editor) => (
              <EditorCard
                key={editor._id}
                editor={editor}
                currentUserEmail={user?.email}
              />
            ))}
          </motion.div>
        )}
      </main>

      <NewEditorModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </PageTransition>
  );
};

export default Dashboard;
