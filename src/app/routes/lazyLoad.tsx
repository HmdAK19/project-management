import { Loader } from "@/shared/components/Loader";
import React, { Suspense } from "react";

export const lazyLoad = <T extends object>(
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
