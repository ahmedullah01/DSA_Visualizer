export const nodeVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1,
    transition: { type: "spring", stiffness: 300, damping: 20 }
  },
  comparing: {
    scale: 1.1,
    boxShadow: "0px 0px 15px 5px rgba(234, 179, 8, 0.6)", // yellow glow
    transition: { duration: 0.2 }
  },
  found: {
    scale: 1.2,
    boxShadow: "0px 0px 20px 8px rgba(34, 197, 94, 0.8)", // green glow
    transition: { duration: 0.3 }
  },
  inserted: {
    scale: [0, 1.2, 1],
    boxShadow: ["0px 0px 0px 0px rgba(59, 130, 246, 0)", "0px 0px 20px 8px rgba(59, 130, 246, 0.8)", "0px 0px 0px 0px rgba(59, 130, 246, 0)"],
    transition: { duration: 0.5 }
  },
  deleted: {
    scale: 0,
    opacity: 0,
    transition: { duration: 0.3 }
  }
};

export const edgeVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { 
    pathLength: 1, 
    opacity: 1,
    transition: { duration: 0.4, ease: "easeInOut" }
  }
};

export const panelVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};
