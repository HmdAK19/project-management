import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { installIntersectionObserverMock } from "@/test/mocks/intersectionObserver";

import { InfiniteScrollTrigger } from "./InfiniteScrollTrigger";

describe("InfiniteScrollTrigger", () => {
  const onLoadMore = vi.fn();

  beforeEach(() => {
    onLoadMore.mockReset();
  });

  it("renders nothing and does not observe after the final page", () => {
    const observer = installIntersectionObserverMock();
    render(
      <InfiniteScrollTrigger
        hasNextPage={false}
        isFetchingNextPage={false}
        onLoadMore={onLoadMore}
      />,
    );

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(observer.latest()).toBeUndefined();
  });

  it("requests the next page when intersecting", () => {
    const observer = installIntersectionObserverMock();
    render(
      <InfiniteScrollTrigger
        hasNextPage
        isFetchingNextPage={false}
        onLoadMore={onLoadMore}
      />,
    );

    act(() => observer.latest()?.emit(true));

    expect(onLoadMore).toHaveBeenCalledOnce();
    expect(observer.latest()?.rootMargin).toBe("240px 0px");
  });

  it("ignores non-intersecting notifications", () => {
    const observer = installIntersectionObserverMock();
    render(
      <InfiniteScrollTrigger
        hasNextPage
        isFetchingNextPage={false}
        onLoadMore={onLoadMore}
      />,
    );

    act(() => observer.latest()?.emit(false));
    expect(onLoadMore).not.toHaveBeenCalled();
  });

  it("deduplicates repeated intersections and button clicks", async () => {
    const observer = installIntersectionObserverMock();
    const user = userEvent.setup();
    render(
      <InfiniteScrollTrigger
        hasNextPage
        isFetchingNextPage={false}
        onLoadMore={onLoadMore}
      />,
    );

    act(() => {
      observer.latest()?.emit(true);
      observer.latest()?.emit(true);
    });
    await user.click(screen.getByRole("button", { name: "Load more" }));

    expect(onLoadMore).toHaveBeenCalledOnce();
  });

  it("allows a new request after the previous request settles", () => {
    const observer = installIntersectionObserverMock();
    const { rerender } = render(
      <InfiniteScrollTrigger
        hasNextPage
        isFetchingNextPage={false}
        onLoadMore={onLoadMore}
      />,
    );

    act(() => observer.latest()?.emit(true));
    rerender(
      <InfiniteScrollTrigger
        hasNextPage
        isFetchingNextPage
        onLoadMore={onLoadMore}
      />,
    );
    rerender(
      <InfiniteScrollTrigger
        hasNextPage
        isFetchingNextPage={false}
        onLoadMore={onLoadMore}
      />,
    );
    act(() => observer.latest()?.emit(true));

    expect(onLoadMore).toHaveBeenCalledTimes(2);
  });

  it("disconnects the observer and exposes its loading state", () => {
    const observer = installIntersectionObserverMock();
    const { unmount } = render(
      <InfiniteScrollTrigger
        hasNextPage
        isFetchingNextPage
        onLoadMore={onLoadMore}
      />,
    );

    expect(screen.getByRole("button")).toBeDisabled();
    expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
    const instance = observer.latest();
    unmount();
    expect(instance?.disconnect).toHaveBeenCalledOnce();
  });
});
