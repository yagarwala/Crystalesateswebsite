import { type ReactNode } from "react";
import { ErrorBoundary } from "@/components/error-boundary";
import { SiteShell } from "@/components/site";
import Home from "@/pages/home";
import About from "@/pages/about";
import Approach from "@/pages/approach";
import Founders from "@/pages/founders";
import PrivateAccess from "@/pages/private-access";
import Contact from "@/pages/contact";
import NotFound from "@/pages/not-found";
import { Route, Switch, Router as WouterRouter } from "wouter";

function Router() {
  return (
    <SiteShell
      render={(loc) => (
        <RoutedErrorBoundary loc={loc}>
          <Switch location={loc}>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/approach" component={Approach} />
          <Route path="/founders" component={Founders} />
          <Route path="/private-access" component={PrivateAccess} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
          </Switch>
        </RoutedErrorBoundary>
      )}
    />
  );
}

function RoutedErrorBoundary({ children, loc }: { children: ReactNode; loc: string }) {
  return <ErrorBoundary resetKey={loc}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}

export default App;
