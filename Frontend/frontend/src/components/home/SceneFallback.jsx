import { motion, useReducedMotion } from "motion/react";
import { SCENE_FALLBACK_CONTENT } from "@/constants/homeContent";
import { cursorBlink } from "@/lib/motion";

const LEFT_BARS = ["w-3/4", "w-1/2", "w-5/6", "w-2/3", "w-1/3"];
const RIGHT_BARS = ["w-2/3", "w-5/6", "w-1/2", "w-3/4", "w-2/5"];

const EditorPanel = ({ title, member, colorVar, bars, prefersReducedMotion }) => (
  <div className="flex-1 rounded-2xl border border-border bg-surface-raised p-4">
    <div className="flex items-center justify-between border-b border-border pb-3">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-border" />
        <span className="h-2 w-2 rounded-full bg-border" />
        <span className="ml-1.5 font-mono text-[11px] text-text-muted">
          {title}
        </span>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-text">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: colorVar }}
        />
        {member}
      </span>
    </div>

    <div className="mt-4 space-y-2.5">
      {bars.map((widthClass, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <span className="w-4 font-mono text-[10px] text-text-muted/50">
            {idx + 1}
          </span>
          <div className={`h-2.5 rounded-sm bg-border ${widthClass}`} />
          {idx === 2 &&
            (prefersReducedMotion ? (
              <span
                className="h-3.5 w-1.5 rounded-[1px]"
                style={{ backgroundColor: colorVar }}
              />
            ) : (
              <motion.span
                variants={cursorBlink}
                animate="animate"
                className="h-3.5 w-1.5 rounded-[1px]"
                style={{ backgroundColor: colorVar }}
              />
            ))}
        </div>
      ))}
    </div>
  </div>
);

const SceneFallback = () => {
  const prefersReducedMotion = useReducedMotion();
  const { leftWindow, rightWindow, syncLabel } = SCENE_FALLBACK_CONTENT;

  return (
    <div
      aria-label="PairUp dual editor workspace preview"
      className="flex h-full w-full flex-col justify-center rounded-2xl border border-border bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        <EditorPanel
          title={leftWindow.title}
          member={leftWindow.member}
          colorVar={leftWindow.colorVar}
          bars={LEFT_BARS}
          prefersReducedMotion={prefersReducedMotion}
        />

        <div className="flex items-center justify-center sm:flex-col sm:px-1">
          <div className="h-px w-8 bg-accent sm:h-10 sm:w-px" />
          <span className="mx-2 rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-text-muted sm:mx-0 sm:my-1.5">
            {syncLabel}
          </span>
          <div className="h-px w-8 bg-accent sm:h-10 sm:w-px" />
        </div>

        <EditorPanel
          title={rightWindow.title}
          member={rightWindow.member}
          colorVar={rightWindow.colorVar}
          bars={RIGHT_BARS}
          prefersReducedMotion={prefersReducedMotion}
        />
      </div>
    </div>
  );
};

export default SceneFallback;
