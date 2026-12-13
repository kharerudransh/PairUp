import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Button from "@/components/common/Button";
import Skeleton from "@/components/common/Skeleton";
import { HOME_HERO } from "@/constants/homeContent";
import { HOME_ANCHORS, ROUTES } from "@/constants/routes";
import { useAuth } from "@/hooks/useAuth";
import { heroItem, heroStagger } from "@/lib/motion";

const HeroScene = lazy(() => import("@/components/home/HeroScene"));

const ScenePlaceholder = () => (
  <div
    aria-hidden="true"
    className="h-[340px] w-full rounded-2xl border border-border bg-surface sm:h-[400px]"
  />
);

const HeroSection = () => {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <section className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          variants={heroStagger}
          initial="initial"
          animate="animate"
          className="lg:col-span-6"
        >
          <motion.span
            variants={heroItem}
            className="inline-flex items-center rounded-lg border border-border bg-surface px-3 py-1 font-mono text-xs text-text-muted"
          >
            {HOME_HERO.eyebrow}
          </motion.span>

          <motion.h1
            variants={heroItem}
            className="mt-5 text-4xl font-semibold tracking-tight text-text sm:text-5xl"
          >
            {HOME_HERO.headline}
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mt-4 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg"
          >
            {HOME_HERO.subtext}
          </motion.p>

          <motion.div
            variants={heroItem}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {isLoading ? (
              <div className="flex items-center gap-3" aria-hidden="true">
                <Skeleton className="h-11 w-36 rounded-xl" />
                <Skeleton className="h-11 w-28 rounded-xl" />
              </div>
            ) : isAuthenticated ? (
              <>
                <Link to={ROUTES.DASHBOARD}>
                  <Button size="lg">
                    <span>{HOME_HERO.actions.openDashboard}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
                <a href={`#${HOME_ANCHORS.HOW_IT_WORKS}`}>
                  <Button variant="secondary" size="lg">
                    {HOME_HERO.actions.seeHowItWorks}
                  </Button>
                </a>
              </>
            ) : (
              <>
                <Link to={ROUTES.REGISTER}>
                  <Button size="lg">
                    <span>{HOME_HERO.actions.getStarted}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link to={ROUTES.LOGIN}>
                  <Button variant="secondary" size="lg">
                    {HOME_HERO.actions.logIn}
                  </Button>
                </Link>
              </>
            )}
          </motion.div>
        </motion.div>

        <motion.div
          variants={heroItem}
          initial="initial"
          animate="animate"
          className="min-h-[340px] sm:min-h-[400px] lg:col-span-6"
        >
          <Suspense fallback={<ScenePlaceholder />}>
            <HeroScene />
          </Suspense>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
