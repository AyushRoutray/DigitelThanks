import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import PaymentsBank from "@/pages/PaymentsBank";
import SweepAccount from "@/pages/SweepAccount";
import Pay from "@/pages/Pay";
import Shop from "@/pages/Shop";
import Help from "@/pages/Help";
import Automation from "@/pages/Automation";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/payments-bank" component={PaymentsBank} />
      <Route path="/sweep-account" component={SweepAccount} />
      <Route path="/pay" component={Pay} />
      <Route path="/shop" component={Shop} />
      <Route path="/help" component={Help} />
      <Route path="/automation" component={Automation} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
