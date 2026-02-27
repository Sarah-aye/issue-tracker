"use client";

import { PropsWithChildren } from "react";
import {
  QueryClient,
  QueryClientProvider as ReactQueryCLientProvider,
} from "@tanstack/react-query";

const queryClient = new QueryClient();

const QueryClientProvider = ({ children }: PropsWithChildren) => {
  return (
    <ReactQueryCLientProvider client={queryClient}>
      {children}
    </ReactQueryCLientProvider>
  );
};

export default QueryClientProvider;
