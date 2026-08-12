import { vi } from "vitest";

type ObserverCallback = ConstructorParameters<typeof IntersectionObserver>[0];

class IntersectionObserverMock implements IntersectionObserver {
  static instances: IntersectionObserverMock[] = [];

  readonly root = null;
  readonly rootMargin: string;
  readonly thresholds = [0];
  readonly observedElements = new Set<Element>();
  readonly disconnect = vi.fn(() => this.observedElements.clear());
  readonly observe = vi.fn((element: Element) => {
    this.observedElements.add(element);
  });
  readonly unobserve = vi.fn((element: Element) => {
    this.observedElements.delete(element);
  });
  readonly takeRecords = vi.fn((): IntersectionObserverEntry[] => []);
  private readonly callback: ObserverCallback;

  constructor(callback: ObserverCallback, options?: IntersectionObserverInit) {
    this.callback = callback;
    this.rootMargin = options?.rootMargin ?? "0px";
    IntersectionObserverMock.instances.push(this);
  }

  emit(isIntersecting: boolean) {
    const entries = [...this.observedElements].map(
      (target) =>
        ({
          boundingClientRect: target.getBoundingClientRect(),
          intersectionRatio: isIntersecting ? 1 : 0,
          intersectionRect: target.getBoundingClientRect(),
          isIntersecting,
          rootBounds: null,
          target,
          time: performance.now(),
        }) satisfies IntersectionObserverEntry,
    );

    this.callback(entries, this);
  }
}

export const installIntersectionObserverMock = () => {
  IntersectionObserverMock.instances = [];
  vi.stubGlobal("IntersectionObserver", IntersectionObserverMock);

  return {
    latest: () => IntersectionObserverMock.instances.at(-1),
  };
};
