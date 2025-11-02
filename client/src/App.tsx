import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import HTML from "./pages/HTML";
import CSS from "./pages/CSS";
import JavaScript from "./pages/JavaScript";
import React from "./pages/React";
import NodeJS from "./pages/NodeJS";

function Router() {
  return (
    <Switch>
      <Route path={"\u002f"} component={Home} />
      <Route path={"\u002fhtml"} component={HTML} />
      <Route path={"\u002fcss"} component={CSS} />
      <Route path={"\u002fjavascript"} component={JavaScript} />
      <Route path={"\u002freact"} component={React} />
      <Route path={"\u002fnodejs"} component={NodeJS} />
      <Route path={"\u002f404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
