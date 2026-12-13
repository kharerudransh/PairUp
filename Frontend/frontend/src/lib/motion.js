export const springs = {
  snappy: { type: "spring", stiffness: 420, damping: 32 },
  gentle: { type: "spring", stiffness: 300, damping: 28 },
  modal: { type: "spring", stiffness: 360, damping: 30 },
};

export const easings = {
  easeOut: [0.16, 1, 0.3, 1],
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.2, ease: easings.easeOut },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.15, ease: easings.easeOut },
  },
};

export const fadeUp = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: easings.easeOut },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.16, ease: easings.easeOut },
  },
};

export const stagger = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.03,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: easings.easeOut },
  },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.96 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: springs.modal,
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.15, ease: easings.easeOut },
  },
};

export const slideIn = {
  left: {
    initial: { opacity: 0, x: -16 },
    animate: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.22, ease: easings.easeOut },
    },
    exit: {
      opacity: 0,
      x: -16,
      transition: { duration: 0.16, ease: easings.easeOut },
    },
  },
  up: {
    initial: { opacity: 0, y: 6 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.18, ease: easings.easeOut },
    },
    exit: {
      opacity: 0,
      y: -4,
      transition: { duration: 0.14, ease: easings.easeOut },
    },
  },
};

export const buttonTap = {
  whileHover: { scale: 1.015 },
  whileTap: { scale: 0.975 },
  transition: springs.snappy,
};

export const cardHover = {
  whileHover: { y: -2 },
  transition: { duration: 0.18, ease: easings.easeOut },
};

export const formShake = {
  shake: {
    x: [0, -6, 6, -4, 4, 0],
    transition: { duration: 0.32, ease: "easeOut" },
  },
  idle: { x: 0 },
};

export const presenceDot = {
  initial: { opacity: 0, scale: 0.5 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: springs.snappy,
  },
  exit: {
    opacity: 0,
    scale: 0.5,
    transition: { duration: 0.15 },
  },
};

export const pulseConnecting = {
  animate: {
    opacity: [1, 0.35, 1],
    transition: { duration: 1.1, repeat: Infinity, ease: "easeInOut" },
  },
};

export const heroStagger = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const heroItem = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: easings.easeOut },
  },
};

export const inViewStagger = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.06,
    },
  },
  viewport: { once: true, amount: 0.05 },
};

export const inViewItem = {
  initial: { opacity: 0, y: 14 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: easings.easeOut },
  },
  viewport: { once: true, amount: 0.05 },
};

export const cursorBlink = {
  animate: {
    opacity: [1, 1, 0, 0],
    transition: { duration: 1, repeat: Infinity, times: [0, 0.49, 0.5, 1] },
  },
};
