import { Loader, PageLoader } from "@/shared/components";
import React, { Suspense } from "react";

export const lazyLoad = <T extends object = object>(
  importFn: () => Promise<{ default: React.ComponentType<T> }>,
  fallback: React.ReactNode = <Loader />
) => {
  const LazyComponent = React.lazy(importFn);

  return (props: T) => (
    <Suspense fallback={fallback}>
      <LazyComponent {...props} />
    </Suspense>
  );
};

export const lazyLoadPage = <T extends object = object>(
  importFn: () => Promise<{ default: React.ComponentType<T> }>,
  fallback: React.ReactNode = <PageLoader />,
) => lazyLoad(importFn, fallback);
