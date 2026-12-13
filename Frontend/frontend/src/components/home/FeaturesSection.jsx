import { motion } from "motion/react";
import FeatureCard from "@/components/home/FeatureCard";
import { FEATURES_CONTENT } from "@/constants/homeContent";
import { HOME_ANCHORS } from "@/constants/routes";
import { inViewItem, inViewStagger } from "@/lib/motion";

const FeaturesSection = () => {
  return (
    <section
      id={HOME_ANCHORS.FEATURES}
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
          {FEATURES_CONTENT.eyebrow}
        </span>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
          {FEATURES_CONTENT.heading}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
          {FEATURES_CONTENT.subtext}
        </p>
      </motion.div>

      <motion.div
        variants={inViewStagger}
        initial="initial"
        whileInView="animate"
        viewport={inViewStagger.viewport}
        className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {FEATURES_CONTENT.items.map((feature) => (
          <FeatureCard
            key={feature.id}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </motion.div>
    </section>
  );
};

export default FeaturesSection;
