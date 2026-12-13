import { HOME_ANCHORS } from "@/constants/routes";

export const HOME_NAV = {
  brand: "PairUp",
  links: [
    { label: "Features", href: `#${HOME_ANCHORS.FEATURES}` },
    { label: "How it works", href: `#${HOME_ANCHORS.HOW_IT_WORKS}` },
  ],
  actions: {
    openDashboard: "Open dashboard",
    getStarted: "Get started",
    logIn: "Log in",
  },
};

export const HOME_HERO = {
  eyebrow: "Built for two developers",
  headline: "Code together, in real time.",
  subtext:
    "PairUp is a shared code editor for two developers. Create an editor, send an invite link, and start typing together.",
  actions: {
    openDashboard: "Open dashboard",
    seeHowItWorks: "How it works",
    getStarted: "Get started",
    logIn: "Log in",
  },
};

export const SCENE_FALLBACK_CONTENT = {
  leftWindow: {
    title: "pair.js",
    member: "You",
    colorVar: "var(--user-color-1)",
  },
  rightWindow: {
    title: "pair.js",
    member: "Partner",
    colorVar: "var(--user-color-2)",
  },
  syncLabel: "Live Yjs sync",
};

export const TYPING_DEMO_CONTENT = {
  eyebrow: "See it in action",
  heading: "Two cursors, one shared buffer.",
  subtext:
    "Both developers edit the same file simultaneously with named cursors and instant synchronization.",
  fileName: "pair-session.js",
  languageLabel: "JavaScript",
  authors: {
    you: { name: "You", colorVar: "var(--user-color-1)" },
    partner: { name: "Partner", colorVar: "var(--user-color-2)" },
  },
  segments: [
    {
      author: "you",
      text: "function findPair(nums, target) {\n  const seen = new Map();\n",
    },
    {
      author: "partner",
      text: "  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n",
    },
    {
      author: "you",
      text: "    if (seen.has(need)) return [seen.get(need), i];\n",
    },
    {
      author: "partner",
      text: "    seen.set(nums[i], i);\n  }\n  return [];\n}",
    },
  ],
};

export const FEATURES_CONTENT = {
  eyebrow: "Features",
  heading: "Focused on pair programming, nothing extra.",
  subtext:
    "Everything needed for two developers to write and review code together without setup friction.",
  items: [
    {
      id: "realtime",
      icon: "Users",
      title: "Real-time editing",
      description:
        "See live cursors, selections, and names as you and your partner type in the same document.",
    },
    {
      id: "invite",
      icon: "Link2",
      title: "Invite by link",
      description:
        "Share a single invite URL from any editor. Invite links stay valid for 7 days.",
    },
    {
      id: "autosave",
      icon: "Save",
      title: "Auto-save",
      description:
        "Changes persist automatically shortly after edits—no manual save button needed.",
    },
    {
      id: "languages",
      icon: "Code2",
      title: "5 languages",
      description:
        "Syntax highlighting for JavaScript, Python, Java, C, and C++ right in the editor.",
    },
    {
      id: "auth",
      icon: "ShieldCheck",
      title: "Google or email sign-in",
      description:
        "Sign in with your Google account or email and password backed by httpOnly cookie sessions.",
    },
    {
      id: "two-devs",
      icon: "GitCompareArrows",
      title: "Built for two",
      description:
        "Every workspace supports up to two developers, and both members have equal access.",
    },
  ],
};

export const HOW_IT_WORKS_CONTENT = {
  eyebrow: "How it works",
  heading: "From link to live code in three steps.",
  subtext: "No downloads or room configuration required.",
  steps: [
    {
      number: "01",
      title: "Create an editor",
      description: "Create an editor, choose a title and language.",
    },
    {
      number: "02",
      title: "Share the link",
      description: "Share the invite link with your partner.",
    },
    {
      number: "03",
      title: "Code together",
      description:
        "Code together, changes sync live and save automatically.",
    },
  ],
};

export const CTA_CONTENT = {
  heading: "Ready to open a shared editor?",
  subtext:
    "Create a workspace for you and your partner and start coding together in seconds.",
  actions: {
    openDashboard: "Open dashboard",
    getStarted: "Get started",
    logIn: "Log in",
  },
};

export const FOOTER_CONTENT = {
  brand: "PairUp",
  tagline: "Real-time collaborative code editing for two developers.",
};
