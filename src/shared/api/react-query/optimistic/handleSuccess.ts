import type { QueryClient, QueryKey } from "@tanstack/react-query";

export type SuccessParams<TData, TVariables> = {
  invalidate?: readonly QueryKey[];
  variableCallback?: (vars: TVariables) => void | Promise<void>;
  resultCallback?: (
    data: TData,
    vars: TVariables,
  ) => void | Promise<void>;
  after?: (vars: TVariables) => void | Promise<void>;
};

export const handleSuccess =
  <TData, TVariables>(
    queryClient: QueryClient,
    config: SuccessParams<TData, TVariables> = {},
  ) =>
  async (data: TData, variables: TVariables) => {
    if (config.invalidate) {
      await Promise.all(
        config.invalidate.map((key) =>
          queryClient.invalidateQueries({ queryKey: key }),
        ),
      );
    }

    await config.resultCallback?.(data, variables);
    await config.variableCallback?.(variables);
    await config.after?.(variables);
  };
