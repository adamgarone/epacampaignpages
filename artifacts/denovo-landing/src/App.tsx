import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { LandingPage } from "@/pages/LandingPage";
import { intents } from "@/data/intents";

const queryClient = new QueryClient();

const homeIntent = intents[0];

function Router() {
  return (
    <Switch>
      <Route path="/">
        <LandingPage intent={homeIntent} />
      </Route>
      {intents.map((intent) => (
        <Route key={intent.slug} path={intent.path}>
          <LandingPage intent={intent} />
        </Route>
      ))}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
