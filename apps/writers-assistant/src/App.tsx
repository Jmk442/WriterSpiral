import { Switch, Route } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import LandingPage from "./pages/LandingPage";
import ManuscriptEditor from "./pages/ManuscriptEditor";
import CharacterDevelopment from "./pages/CharacterDevelopment";
import ContentStudio from "./pages/ContentStudio";
import SideBySide from "./pages/SideBySide";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/manuscript" component={ManuscriptEditor} />
      <Route path="/characters" component={CharacterDevelopment} />
      <Route path="/content" component={ContentStudio} />
      <Route path="/sidebyside" component={SideBySide} />
      <Route component={LandingPage} />
    </Switch>
  );
}

function App() {
  return (
    <div className="app-container">
      <QueryClientProvider client={queryClient}>
        <Router />
      </QueryClientProvider>
    </div>
  );
}

export default App;