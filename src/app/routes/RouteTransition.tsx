import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocation, useOutlet } from "react-router-dom";

const TRANSITION = {
  duration: 0.32,
  ease: [0.22, 1, 0.36, 1],
} as const;

const pageVariants = {
  initial: { opacity: 0, y: 10, scale: 0.996 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -6, scale: 0.998 },
} as const;

const BOARD_ROUTE_PATTERN = /^(\/projects\/[^/]+\/boards)(?:\/[^/]+)?\/?$/;

/**
 * Routes that render the same workspace share a transition identity. Internal
 * redirects and entity selection can then update content without replaying the
 * page-level enter/exit animation.
 */
const getTransitionKey = (pathname: string) =>
  pathname.match(BOARD_ROUTE_PATTERN)?.[1] ?? pathname;

/**
 * Owns page-level navigation motion so route components stay presentation-only.
 * Search/hash changes intentionally keep the current page mounted; only a new
 * pathname represents a page transition.
 */
export const RouteTransition = () => {
  const location = useLocation();
  const transitionKey = getTransitionKey(location.pathname);
  const outlet = useOutlet();
  const reduceMotion = useReducedMotion();
  const pageRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    pageRef.current?.closest("main")?.scrollTo({ top: 0, left: 0 });
  }, [transitionKey]);

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        key={transitionKey}
        ref={pageRef}
        variants={reduceMotion ? undefined : pageVariants}
        initial={reduceMotion ? false : "initial"}
        animate={reduceMotion ? undefined : "animate"}
        exit={reduceMotion ? undefined : "exit"}
        transition={TRANSITION}
        style={{
          display: "flex",
          flex: 1,
          minHeight: 0,
          minWidth: 0,
          flexDirection: "column",
          transformOrigin: "50% 20%",
          willChange: reduceMotion ? "auto" : "transform, opacity",
        }}
      >
        {outlet}
      </motion.div>
    </AnimatePresence>
  );
};
