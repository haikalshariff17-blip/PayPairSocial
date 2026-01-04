import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { UserProvider } from "@/lib/user-context";
import NotFound from "@/pages/not-found";
import SignIn from "@/pages/SignIn";
import Home from "@/pages/Home";
import Wallet from "@/pages/Wallet";
import Transactions from "@/pages/Transactions";
import Markets from "@/pages/Markets";
import Profile from "@/pages/Profile";
import SendRequest from "@/pages/SendRequest";

function Router() {
  return (
    <Switch>
      <Route path="/" component={SignIn} />
      <Route path="/home" component={Home} />
      <Route path="/wallet" component={Wallet} />
      <Route path="/transactions" component={Transactions} />
      <Route path="/markets" component={Markets} />
      <Route path="/profile" component={Profile} />
      <Route path="/send-request" component={SendRequest} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </UserProvider>
    </QueryClientProvider>
  );
}

export default App;
