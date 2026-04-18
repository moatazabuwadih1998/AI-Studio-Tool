import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Home from "@/pages/home";
import TextSnap from "@/pages/textsnap";
import Aikonati from "@/pages/aikonati";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import { useEffect } from "react";
import { useTheme } from "@/hooks/use-theme";

const queryClient = new QueryClient();

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  useTheme(); // Initialize theme
  return <>{children}</>;
}

function Router() {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      <Navbar />
      <main className="flex-1 flex flex-col pt-16">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/textsnap" component={TextSnap} />
          <Route path="/aikonati" component={Aikonati} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeWrapper>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </ThemeWrapper>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
