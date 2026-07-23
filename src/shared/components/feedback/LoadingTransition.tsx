import { useEffect, useRef, useState, type ReactNode } from "react";
import { Box, type SxProps, type Theme } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";

type LoadingPhase = "waiting" | "loading" | "content";

export type LoadingTransitionProps = {
  loading: boolean;
  fallback: ReactNode;
  children: ReactNode;
  delayMs?: number;
  minimumLoadingMs?: number;
  durationMs?: number;
  sx?: SxProps<Theme>;
};

const DEFAULT_DELAY_MS = 120;
const DEFAULT_MINIMUM_LOADING_MS = 240;
const DEFAULT_DURATION_MS = 180;

/**
 * Owns the visual policy for replacing a loading placeholder with real content.
 * The fallback stays mounted during the cross-fade, which prevents abrupt swaps,
 * while a short delay avoids flashing it for fast requests.
 */
export const LoadingTransition = ({
  loading,
  fallback,
  children,
  delayMs = DEFAULT_DELAY_MS,
  minimumLoadingMs = DEFAULT_MINIMUM_LOADING_MS,
  durationMs = DEFAULT_DURATION_MS,
  sx,
}: LoadingTransitionProps) => {
  const [phase, setPhase] = useState<LoadingPhase>(
    loading ? "waiting" : "content",
  );
  const fallbackShownAt = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (loading) {
      if (phase === "loading") return;

      setPhase("waiting");
      timer = setTimeout(() => {
        fallbackShownAt.current = performance.now();
        setPhase("loading");
      }, Math.max(0, delayMs));
    } else {
      if (phase === "content") return;

      const elapsed = fallbackShownAt.current
        ? performance.now() - fallbackShownAt.current
        : minimumLoadingMs;
      const remaining =
        phase === "loading" ? Math.max(0, minimumLoadingMs - elapsed) : 0;

      timer = setTimeout(() => {
        fallbackShownAt.current = null;
        setPhase("content");
      }, remaining);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [delayMs, loading, minimumLoadingMs, phase]);

  const showFallback = phase === "loading";
  const showContent = phase === "content";
  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: durationMs / 1000, ease: [0.4, 0, 0.2, 1] as const };

  return (
    <Box
      aria-busy={loading}
      sx={{
        display: "grid",
        "& > [data-loading-layer]": {
          gridArea: "1 / 1",
          minWidth: 0,
        },
        ...sx,
      }}
    >
      <Box
        component={motion.div}
        data-loading-layer="fallback"
        aria-hidden={!showFallback}
        initial={false}
        animate={{ opacity: showFallback ? 1 : 0 }}
        transition={transition}
        sx={{
          pointerEvents: "none",
        }}
      >
        {fallback}
      </Box>
      <Box
        component={motion.div}
        data-loading-layer="content"
        aria-hidden={!showContent}
        initial={false}
        animate={{
          opacity: showContent ? 1 : 0,
          y: showContent && !reduceMotion ? 0 : reduceMotion ? 0 : 3,
        }}
        transition={transition}
        sx={{
          pointerEvents: showContent ? "auto" : "none",
        }}
      >
        {children}
      </Box>
    </Box>
  );
};
