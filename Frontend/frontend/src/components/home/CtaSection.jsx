import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Button from "@/components/common/Button";
import Skeleton from "@/components/common/Skeleton";
import { CTA_CONTENT } from "@/constants/homeContent";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/hooks/useAuth";
import { inViewItem } from "@/lib/motion";

const CtaSection = () => {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <motion.div
        variants={inViewItem}
        initial="initial"
        whileInView="whileInView"
        viewport={inViewItem.viewport}
        className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-surface p-8 sm:flex-row sm:items-center sm:p-10"
      >
        <div className="max-w-xl">
          <h2 className="text-2xl font-semibold tracking-tight text-text">
            {CTA_CONTENT.heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-muted sm:text-base">
            {CTA_CONTENT.subtext}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3">
          {isLoading ? (
            <Skeleton className="h-11 w-36 rounded-xl" />
          ) : isAuthenticated ? (
            <Link to={ROUTES.DASHBOARD}>
              <Button size="lg">
                <span>{CTA_CONTENT.actions.openDashboard}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          ) : (
            <>
              <Link to={ROUTES.LOGIN}>
                <Button variant="secondary" size="lg">
                  {CTA_CONTENT.actions.logIn}
                </Button>
              </Link>
              <Link to={ROUTES.REGISTER}>
                <Button size="lg">
                  <span>{CTA_CONTENT.actions.getStarted}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
            </>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default CtaSection;
