import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { useAppSelector } from "@PokeStore/hooks";
import { selectIsLoading } from "@PokeStore/slices/loadingSlice";

interface LoadingContextValue {
  isLoading: boolean;
}

const LoadingContext = createContext<LoadingContextValue | null>(null);

export function LoadingProvider({ children }: { children: ReactNode }) {
  const isLoading = useAppSelector(selectIsLoading);

  const value = useMemo(() => ({ isLoading }), [isLoading]);

  return (
    <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>
  );
}

export function useLoading(): LoadingContextValue {
  const ctx = useContext(LoadingContext);
  if (!ctx) {
    throw new Error("useLoading must be used within LoadingProvider");
  }
  return ctx;
}
