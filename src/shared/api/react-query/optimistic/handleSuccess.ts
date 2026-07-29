import type { QueryClient, QueryKey } from "@tanstack/react-query";

export type SuccessParams<TVariables> = {
  invalidate?: readonly QueryKey[];
  variableCallback?: (vars: TVariables) => void | Promise<void>;
  after?: (vars: TVariables) => void | Promise<void>;
};

export const handleSuccess =
  <TData, TVariables>(
    queryClient: QueryClient,
    config: SuccessParams<TVariables> = {},
  ) =>
  async (_: TData, variables: TVariables) => {
    if (config.invalidate) {
      await Promise.all(
        config.invalidate.map((key) =>
          queryClient.invalidateQueries({ queryKey: key }),
        ),
      );
    }

    await config.variableCallback?.(variables);
    await config.after?.(variables);
  };
