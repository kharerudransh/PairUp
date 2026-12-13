import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { HOW_IT_WORKS_CONTENT } from "@/constants/homeContent";
import { HOME_ANCHORS } from "@/constants/routes";
import { inViewItem, inViewStagger, staggerItem } from "@/lib/motion";

const HowItWorks = () => {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.78", "end 0.55"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (prefersReducedMotion) return;
    if (latest < 0.34) {
      setActiveStep(0);
    } else if (latest < 0.68) {
      setActiveStep(1);
    } else {
      setActiveStep(2);
    }
  });

  return (
    <section
      ref={sectionRef}
      id={HOME_ANCHORS.HOW_IT_WORKS}
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16"
    >
      <motion.div
        variants={inViewItem}
        initial="initial"
        whileInView="whileInView"
        viewport={inViewItem.viewport}
        className="max-w-2xl"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          {HOW_IT_WORKS_CONTENT.eyebrow}
        </span>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
          {HOW_IT_WORKS_CONTENT.heading}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
          {HOW_IT_WORKS_CONTENT.subtext}
        </p>
      </motion.div>

      <motion.div
        variants={inViewStagger}
        initial="initial"
        whileInView="animate"
        viewport={inViewStagger.viewport}
        className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3"
      >
        {HOW_IT_WORKS_CONTENT.steps.map((step, index) => {
          const isHighlighted = !prefersReducedMotion && activeStep === index;

          return (
            <motion.div
              key={step.number}
              variants={staggerItem}
              className={`rounded-2xl border p-6 transition-colors duration-200 ${
                isHighlighted
                  ? "border-accent bg-surface-raised"
                  : "border-border bg-surface"
              }`}
            >
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border font-mono text-xs font-semibold transition-colors duration-200 ${
                  isHighlighted
                    ? "border-accent bg-accent text-text"
                    : "border-border bg-surface-raised text-text-muted"
                }`}
              >
                {step.number}
              </span>

              <h3 className="mt-4 text-base font-semibold tracking-tight text-text">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {step.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default HowItWorks;
