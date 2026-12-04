"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades content up once as it enters the viewport. */
export function Reveal({
  delay = 0,
  y = 28,
  className,
  children,
  ...rest
}: { delay?: number; y?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, ease, delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Staggers its direct `RevealItem` children as the group scrolls into view. */
export function RevealGroup({ className, children, stagger = 0.08, as = "div" }: { className?: string; children: React.ReactNode; stagger?: number; as?: "div" | "ul" | "ol" | "dl" }) {
  const Comp = motion[as];
  return (
    <Comp
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      className={className}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({ className, children, as = "div" }: { className?: string; children: React.ReactNode; as?: "div" | "li" | "article" }) {
  const Comp = motion[as];
  return (
    <Comp
      variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
      className={className}
    >
      {children}
    </Comp>
  );
}
