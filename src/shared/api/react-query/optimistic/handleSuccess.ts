import type { QueryClient, QueryKey } from "@tanstack/react-query";

export type SuccessParams<TVariables> = {
  invalidate?: readonly QueryKey[];
  variableCallback?: (vars: TVariables) => void;
  after?: (vars: TVariables) => void;
};

export const handleSuccess =
  <TData, TVariables>(
    queryClient: QueryClient,
    config: SuccessParams<TVariables> = {}
  ) =>
  (_: TData, variables: TVariables) => {
    if (config.invalidate) {
      config.invalidate.forEach((key) =>
        queryClient.invalidateQueries({ queryKey: key })
      );
    }

    config.variableCallback?.(variables);
    config.after?.(variables);
  };
