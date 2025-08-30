import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "@/pages/landing";
import SpiralAuthor from "@/pages/spiral-author";
import HowToPage from "@/pages/how-to";
import InspirationPage from "@/pages/inspiration";
import SuggestionsPage from "@/pages/suggestions";
import MindMapPage from "@/pages/mind-map";
import AdaptiveExperiencePage from "@/pages/adaptive-experience";
import StoryDevelopmentPage from "@/pages/story-development";
import ChapterManager from "@/pages/chapter-manager";
import PodcastStudio from "@/pages/podcast-studio";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/app" component={SpiralAuthor} />
      <Route path="/how-to" component={HowToPage} />
      <Route path="/inspiration" component={InspirationPage} />
      <Route path="/suggestions" component={SuggestionsPage} />
      <Route path="/mind-map" component={MindMapPage} />
      <Route path="/adaptive" component={AdaptiveExperiencePage} />
      <Route path="/story-development" component={StoryDevelopmentPage} />
      <Route path="/chapters" component={ChapterManager} />
      <Route path="/podcast" component={PodcastStudio} />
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
