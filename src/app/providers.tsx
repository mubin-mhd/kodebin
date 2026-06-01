import { type JSX } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { GradientBackground } from "@shared/ui/background";
import { AuthProvider } from "@providers/AuthProvider.jsx";
import { AppRouter } from "./router";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export function AppProviders(): JSX.Element {
  console.log("test lazy git");
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <div className="theme-dark min-h-screen text-text-primary">
            <GradientBackground animated>
              <AppRouter />
            </GradientBackground>
          </div>
        </AuthProvider>
      </QueryClientProvider>
    </BrowserRouter>
  );
}
