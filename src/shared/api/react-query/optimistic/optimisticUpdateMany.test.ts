import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";

import { cacheUpdate, optimisticUpdateMany } from "./optimisticUpdateMany";
import { rollbackMany } from "./rollbackMany";

describe("optimisticUpdateMany", () => {
  it("updates multiple caches and restores every snapshot", async () => {
    const queryClient = new QueryClient();
    const firstKey = ["first"] as const;
    const secondKey = ["second"] as const;
    queryClient.setQueryData(firstKey, { count: 1 });
    queryClient.setQueryData(secondKey, ["before"]);

    const context = await optimisticUpdateMany(queryClient, [
      cacheUpdate<{ count: number }>({
        queryKey: firstKey,
        updateCache: (old) => (old ? { count: old.count + 1 } : old),
      }),
      cacheUpdate<string[]>({
        queryKey: secondKey,
        updateCache: (old) => (old ? [...old, "optimistic"] : old),
      }),
    ]);

    expect(queryClient.getQueryData(firstKey)).toEqual({ count: 2 });
    expect(queryClient.getQueryData(secondKey)).toEqual([
      "before",
      "optimistic",
    ]);

    rollbackMany(queryClient)(new Error("failed"), undefined, context);

    expect(queryClient.getQueryData(firstKey)).toEqual({ count: 1 });
    expect(queryClient.getQueryData(secondKey)).toEqual(["before"]);
  });
});
