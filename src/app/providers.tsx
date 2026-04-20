import { type JSX } from "react";
import { BrowserRouter } from "react-router-dom";
import { GradientBackground } from "@shared/ui/background";
import { AppRouter } from "./router";

export function AppProviders(): JSX.Element {
  return (
    <BrowserRouter>
      <div className="theme-dark min-h-screen text-text-primary">
        <GradientBackground animated>
          <AppRouter />
        </GradientBackground>
      </div>
    </BrowserRouter>
  );
}
