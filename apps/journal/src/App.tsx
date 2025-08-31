import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "@/pages/landing-new";
import SpiralJournal from "@/pages/spiral-journal";
import HowToPage from "@/pages/how-to";
import InspirationPage from "@/pages/inspiration";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/app" component={SpiralJournal} />
      <Route path="/how-to" component={HowToPage} />
      <Route path="/inspiration" component={InspirationPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <div className="app-container">
      <div className="editor-container">
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </QueryClientProvider>
      </div>
    </div>
  );
}

export default App;
