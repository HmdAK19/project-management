import type { PropsWithChildren, ReactElement } from "react";
import { render, type RenderOptions } from "@testing-library/react";
import {
  QueryClient,
  QueryClientProvider,
  type QueryClientConfig,
} from "@tanstack/react-query";
import { configureStore, type PreloadedStateShapeFromReducersMapObject } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { rootReducer, type RootState } from "@app/store/rootReducer";

type PreloadedState = PreloadedStateShapeFromReducersMapObject<RootState>;

interface TestRenderOptions extends Omit<RenderOptions, "wrapper"> {
  preloadedState?: PreloadedState;
  queryClient?: QueryClient;
}

const testQueryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      retry: false,
      gcTime: 0,
    },
    mutations: {
      retry: false,
    },
  },
};

export const createTestQueryClient = () =>
  new QueryClient(testQueryClientConfig);

export const createTestStore = (preloadedState?: PreloadedState) =>
  configureStore({
    reducer: rootReducer,
    preloadedState,
  });

export const renderWithProviders = (
  ui: ReactElement,
  {
    preloadedState,
    queryClient = createTestQueryClient(),
    ...renderOptions
  }: TestRenderOptions = {},
) => {
  const store = createTestStore(preloadedState);

  const Wrapper = ({ children }: PropsWithChildren) => (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </Provider>
  );

  return {
    store,
    queryClient,
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  };
};
