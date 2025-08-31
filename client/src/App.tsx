import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "./pages/LandingPage";
import SpiralJournal from "./pages/SpiralJournal";
import WritersAssistant from "./pages/WritersAssistant";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/app" component={SpiralJournal} />
      <Route path="/journal" component={SpiralJournal} />
      <Route path="/writers-assistant" component={WritersAssistant} />
      <Route path="/writers-assistant/*" component={WritersAssistant} />
      <Route component={SpiralJournal} />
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
