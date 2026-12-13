import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";

const PageTransition = ({ children, className = "" }) => {
  return (
    <motion.div
      variants={fadeUp}
      initial="initial"
      animate="animate"
      exit="exit"
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
