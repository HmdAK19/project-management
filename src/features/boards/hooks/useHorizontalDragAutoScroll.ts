import { useCallback, useEffect, useRef } from "react";

const DEFAULT_EDGE_SIZE = 96;
const DEFAULT_MAX_SPEED = 900;

interface HorizontalDragAutoScrollOptions {
  edgeSize?: number;
  maxSpeed?: number;
  onPointerPositionChange?: (position: PointerPosition) => void;
}

export interface PointerPosition {
  x: number;
  y: number;
}

interface HorizontalAutoScrollBounds {
  left: number;
  right: number;
}

export const getHorizontalAutoScrollVelocity = (
  pointerX: number,
  bounds: HorizontalAutoScrollBounds,
  edgeSize: number,
  maxSpeed: number,
) => {
  const effectiveEdgeSize = Math.min(
    edgeSize,
    (bounds.right - bounds.left) / 2,
  );

  if (pointerX < bounds.left + effectiveEdgeSize) {
    const intensity = Math.min(
      1,
      (bounds.left + effectiveEdgeSize - pointerX) / effectiveEdgeSize,
    );
    return -maxSpeed * intensity * intensity;
  }

  if (pointerX > bounds.right - effectiveEdgeSize) {
    const intensity = Math.min(
      1,
      (pointerX - (bounds.right - effectiveEdgeSize)) / effectiveEdgeSize,
    );
    return maxSpeed * intensity * intensity;
  }

  return 0;
};

export const useHorizontalDragAutoScroll = ({
  edgeSize = DEFAULT_EDGE_SIZE,
  maxSpeed = DEFAULT_MAX_SPEED,
  onPointerPositionChange,
}: HorizontalDragAutoScrollOptions = {}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const pointerRef = useRef<PointerPosition | null>(null);
  const onPointerPositionChangeRef = useRef(onPointerPositionChange);
  const animationFrameRef = useRef<number | null>(null);
  const previousTimeRef = useRef<number | null>(null);
  const draggingRef = useRef(false);

  const stop = useCallback(() => {
    draggingRef.current = false;
    previousTimeRef.current = null;

    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }, []);

  const step = useCallback(
    (time: number) => {
      if (!draggingRef.current) return;

      const container = containerRef.current;
      const pointer = pointerRef.current;

      if (container && pointer) {
        const bounds = container.getBoundingClientRect();
        const velocity = getHorizontalAutoScrollVelocity(
          pointer.x,
          bounds,
          edgeSize,
          maxSpeed,
        );
        const elapsedSeconds = Math.min(
          (time - (previousTimeRef.current ?? time)) / 1000,
          0.05,
        );

        if (velocity !== 0) {
          container.scrollLeft += velocity * elapsedSeconds;
        }

        // Re-evaluate the physical target after every scroll frame. The drag
        // library only observes the closest vertical scroll container.
        onPointerPositionChangeRef.current?.(pointer);
      }

      previousTimeRef.current = time;
      animationFrameRef.current = requestAnimationFrame(step);
    },
    [edgeSize, maxSpeed],
  );

  const start = useCallback(() => {
    if (draggingRef.current) return;

    draggingRef.current = true;
    previousTimeRef.current = null;
    animationFrameRef.current = requestAnimationFrame(step);
  }, [step]);

  useEffect(() => {
    onPointerPositionChangeRef.current = onPointerPositionChange;
  }, [onPointerPositionChange]);

  useEffect(() => {
    const updatePointer = (position: PointerPosition) => {
      if (!draggingRef.current) return;
      pointerRef.current = position;
      onPointerPositionChangeRef.current?.(position);
    };
    const handleMouseMove = (event: MouseEvent) => {
      updatePointer({ x: event.clientX, y: event.clientY });
    };
    const handlePointerMove = (event: PointerEvent) => {
      updatePointer({ x: event.clientX, y: event.clientY });
    };
    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0] ?? event.changedTouches[0];
      if (draggingRef.current && touch) {
        updatePointer({
          x: touch.clientX,
          y: touch.clientY,
        });
      }
    };

    window.addEventListener("pointermove", handlePointerMove, true);
    window.addEventListener("mousemove", handleMouseMove, true);
    window.addEventListener("touchmove", handleTouchMove, {
      capture: true,
      passive: true,
    });

    return () => {
      stop();
      window.removeEventListener("pointermove", handlePointerMove, true);
      window.removeEventListener("mousemove", handleMouseMove, true);
      window.removeEventListener("touchmove", handleTouchMove, true);
    };
  }, [stop]);

  const setContainerRef = useCallback((node: HTMLElement | null) => {
    containerRef.current = node;
  }, []);

  const getPointerPosition = useCallback(() => pointerRef.current, []);

  return { setContainerRef, getPointerPosition, start, stop };
};
