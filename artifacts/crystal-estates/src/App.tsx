import { type ReactNode } from "react";
import { ErrorBoundary } from "@/components/error-boundary";
import { SiteShell } from "@/components/site";
import Home from "@/pages/home";
import About from "@/pages/about";
import Approach from "@/pages/approach";
import Founders from "@/pages/founders";
import Landowners from "@/pages/landowners";
import Partners from "@/pages/partners";
import PartnerBuyers from "@/pages/partners/buyers";
import PartnerBrokers from "@/pages/partners/brokers";
import PartnerDevelopment from "@/pages/partners/development";
import Faq from "@/pages/faq";
import Privacy from "@/pages/privacy";
import PrivateAccess from "@/pages/private-access";
import Contact from "@/pages/contact";
import ExperienceIndex from "@/pages/experience/index";
import LandTransactions from "@/pages/experience/land";
import {
  AltDrxRedirect,
  ClancyGlobalPage,
  CrystalManorPage,
  DivineSerenityPage,
  SummersPage,
} from "@/pages/experience/project";
import JournalIndex from "@/pages/journal";
import LandownerJointVentureArticle from "@/pages/journal/landowner-joint-venture";
import NotFound from "@/pages/not-found";
import { Route, Switch, Router as WouterRouter } from "wouter";

function Router() {
  return (
    <SiteShell
      render={(loc) => (
        <RoutedErrorBoundary loc={loc}>
          <Switch location={loc.replace(/\/+$/, "") || "/"}>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/approach" component={Approach} />
          <Route path="/partners" component={Partners} />
          <Route path="/partners/buyers" component={PartnerBuyers} />
          <Route path="/partners/brokers" component={PartnerBrokers} />
          <Route path="/partners/development" component={PartnerDevelopment} />
          <Route path="/landowners" component={Landowners} />
          <Route path="/founders" component={Founders} />
          <Route path="/faq" component={Faq} />
          <Route path="/journal" component={JournalIndex} />
          <Route path="/journal/landowner-joint-venture-california" component={LandownerJointVentureArticle} />
          <Route path="/privacy" component={Privacy} />
          <Route path="/private-access" component={PrivateAccess} />
          <Route path="/contact" component={Contact} />
          <Route path="/experience" component={ExperienceIndex} />
          <Route path="/experience/crystal-manor" component={CrystalManorPage} />
          <Route path="/experience/summers-orchid-nirvana" component={SummersPage} />
          <Route path="/experience/divine-serenity" component={DivineSerenityPage} />
          <Route path="/experience/clancy-global" component={ClancyGlobalPage} />
          <Route path="/experience/alt-drx" component={AltDrxRedirect} />
          <Route path="/experience/land-transactions" component={LandTransactions} />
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

function App({ ssrPath }: { ssrPath?: string } = {}) {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")} ssrPath={ssrPath}>
      <Router />
    </WouterRouter>
  );
}

export default App;
