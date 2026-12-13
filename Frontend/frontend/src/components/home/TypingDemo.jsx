import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Badge from "@/components/common/Badge";
import { TYPING_DEMO_CONTENT } from "@/constants/homeContent";
import { cursorBlink, inViewItem } from "@/lib/motion";

const TYPE_INTERVAL_MS = 42;
const PAUSE_END_MS = 1800;

const buildTimeline = (segments) => {
  const steps = [];
  let accumulated = "";

  segments.forEach((segment) => {
    for (let i = 0; i < segment.text.length; i += 1) {
      accumulated += segment.text[i];
      steps.push({ text: accumulated, author: segment.author });
    }
  });

  return steps;
};

const AuthorPill = ({ author, isActive }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium transition-colors duration-150 ${
      isActive
        ? "border-text-muted/40 bg-surface-raised text-text"
        : "border-border bg-surface text-text-muted"
    }`}
  >
    <span
      className="h-2 w-2 rounded-full"
      style={{ backgroundColor: author.colorVar }}
      aria-hidden="true"
    />
    <span>{author.name}</span>
  </span>
);

const TypingDemo = () => {
  const prefersReducedMotion = useReducedMotion();

  const timeline = useMemo(
    () => buildTimeline(TYPING_DEMO_CONTENT.segments),
    []
  );
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || timeline.length === 0) {
      return undefined;
    }

    const isAtEnd = stepIndex >= timeline.length - 1;
    const delay = isAtEnd ? PAUSE_END_MS : TYPE_INTERVAL_MS;

    const timer = setTimeout(() => {
      setStepIndex((prev) => (prev >= timeline.length - 1 ? 0 : prev + 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [stepIndex, timeline.length, prefersReducedMotion]);

  const activeFrame = prefersReducedMotion
    ? timeline[timeline.length - 1]
    : timeline[stepIndex] || timeline[0];

  const lines = activeFrame.text.split("\n");
  const activeAuthor = TYPING_DEMO_CONTENT.authors[activeFrame.author];
  const partnerAuthor =
    activeFrame.author === "you"
      ? TYPING_DEMO_CONTENT.authors.partner
      : TYPING_DEMO_CONTENT.authors.you;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <motion.div
        variants={inViewItem}
        initial="initial"
        whileInView="whileInView"
        viewport={inViewItem.viewport}
        className="mx-auto max-w-3xl"
      >
        <div className="mb-8 text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-accent">
            {TYPING_DEMO_CONTENT.eyebrow}
          </span>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
            {TYPING_DEMO_CONTENT.heading}
          </h2>
          <p className="mt-2 text-sm text-text-muted sm:text-base">
            {TYPING_DEMO_CONTENT.subtext}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-text">
                {TYPING_DEMO_CONTENT.fileName}
              </span>
              <Badge>{TYPING_DEMO_CONTENT.languageLabel}</Badge>
            </div>

            <div className="flex items-center gap-2">
              <AuthorPill
                author={TYPING_DEMO_CONTENT.authors.you}
                isActive={!prefersReducedMotion && activeFrame.author === "you"}
              />
              <AuthorPill
                author={TYPING_DEMO_CONTENT.authors.partner}
                isActive={
                  !prefersReducedMotion && activeFrame.author === "partner"
                }
              />
            </div>
          </div>

          <div className="overflow-x-auto bg-background p-4 font-mono text-xs leading-6 sm:p-5 sm:text-sm sm:leading-7">
            <div className="min-w-max space-y-0.5">
              {lines.map((line, index) => {
                const isLastLine = index === lines.length - 1;

                return (
                  <div key={index} className="flex items-start">
                    <span className="w-8 shrink-0 select-none pr-4 text-right text-text-muted/50">
                      {index + 1}
                    </span>
                    <pre className="whitespace-pre text-text">
                      {line}
                      {isLastLine && !prefersReducedMotion && (
                        <span className="relative inline-flex items-center align-middle">
                          <motion.span
                            variants={cursorBlink}
                            animate="animate"
                            className="inline-block h-4 w-0.5"
                            style={{ backgroundColor: activeAuthor.colorVar }}
                          />
                          <span
                            className="ml-1 rounded px-1.5 py-0.5 font-sans text-[10px] font-medium leading-none text-text"
                            style={{ backgroundColor: activeAuthor.colorVar }}
                          >
                            {activeAuthor.name}
                          </span>
                        </span>
                      )}
                      {isLastLine && prefersReducedMotion && (
                        <span
                          className="ml-2 inline-block rounded px-1.5 py-0.5 font-sans text-[10px] font-medium leading-none text-text"
                          style={{ backgroundColor: partnerAuthor.colorVar }}
                        >
                          {partnerAuthor.name}
                        </span>
                      )}
                    </pre>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default TypingDemo;
