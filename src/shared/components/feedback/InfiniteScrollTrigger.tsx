import { useCallback, useEffect, useRef } from "react";

import { Box, Button, CircularProgress } from "@mui/material";

import { componentStyles } from "./InfiniteScrollTrigger.styles";

type InfiniteScrollTriggerProps = {
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
  label?: string;
};

export const InfiniteScrollTrigger = ({
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
  label = "Load more",
}: InfiniteScrollTriggerProps) => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const requestInFlightRef = useRef(false);

  useEffect(() => {
    if (!isFetchingNextPage) {
      requestInFlightRef.current = false;
    }
  }, [isFetchingNextPage]);

  const requestNextPage = useCallback(() => {
    if (!hasNextPage || isFetchingNextPage || requestInFlightRef.current) {
      return;
    }
    requestInFlightRef.current = true;
    onLoadMore();
  }, [hasNextPage, isFetchingNextPage, onLoadMore]);

  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger || !hasNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          requestNextPage();
        }
      },
      { rootMargin: "240px 0px" },
    );

    observer.observe(trigger);
    return () => observer.disconnect();
  }, [hasNextPage, requestNextPage]);

  if (!hasNextPage) return null;

  return (
    <Box
      ref={triggerRef}
      role="status"
      aria-live="polite"
      sx={componentStyles.root}
    >
      <Button
        variant="outlined"
        disabled={isFetchingNextPage}
        onClick={requestNextPage}
        startIcon={
          isFetchingNextPage ? (
            <CircularProgress size={16} color="inherit" />
          ) : undefined
        }
      >
        {isFetchingNextPage ? "Loading…" : label}
      </Button>
    </Box>
  );
};
