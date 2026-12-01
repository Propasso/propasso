import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { useEffect } from "react";
import { CookieConsentProvider } from "@/hooks/use-cookie-consent";
import CookieConsent from "@/components/CookieConsent";
import CookieConsentTrigger from "@/components/CookieConsentTrigger";
import HubSpotTracking from "@/components/HubSpotTracking";

import Index from "./pages/Index";
import Styleguide from "./pages/Styleguide";
import Contact from "./pages/Contact";
import Werkwijze from "./pages/Werkwijze";
import WerkwijzePersoonlijkPlan from "./pages/WerkwijzePersoonlijkPlan";
import OverPropasso from "./pages/OverPropasso";
import VeelgesteldeVragen from "./pages/VeelgesteldeVragen";
import Kennisbank from "./pages/Kennisbank";
import KennisbankPillar from "./pages/KennisbankPillar";
import KennisbankArticle from "./pages/KennisbankArticle";
import Disclaimer from "./pages/Disclaimer";
import Privacyverklaring from "./pages/Privacyverklaring";
import AlgemeneVoorwaarden from "./pages/AlgemeneVoorwaarden";
import Cookieverklaring from "./pages/Cookieverklaring";
import NotFound from "./pages/NotFound";
import Quickscan from "./pages/Quickscan";
import ExitPlanning from "./pages/ExitPlanning";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Link met anker (bv. /contact#agenda): scroll naar dat element zodra het er is.
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (tries++ < 20) {
        timer = setTimeout(tryScroll, 100);
      } else {
        window.scrollTo(0, 0);
      }
    };
    tryScroll();
    return () => clearTimeout(timer);
  }, [pathname, hash]);
  return null;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/werkwijze" element={<Werkwijze />} />
    <Route path="/werkwijze/persoonlijk-plan-opstellen" element={<WerkwijzePersoonlijkPlan />} />
    <Route path="/exit-planning" element={<ExitPlanning />} />
    <Route path="/over-propasso" element={<OverPropasso />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/veelgestelde-vragen" element={<VeelgesteldeVragen />} />
    <Route path="/kennisbank" element={<Kennisbank />} />
    <Route path="/kennisbank/thema/:categorySlug" element={<KennisbankPillar />} />
    <Route path="/kennisbank/:slug" element={<KennisbankArticle />} />
    <Route path="/disclaimer" element={<Disclaimer />} />
    <Route path="/privacyverklaring" element={<Privacyverklaring />} />
    <Route path="/algemene-voorwaarden" element={<AlgemeneVoorwaarden />} />
    <Route path="/cookieverklaring" element={<Cookieverklaring />} />
    <Route path="/quickscan" element={<Quickscan />} />
    <Route path="/styleguide" element={<Styleguide />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CookieConsentProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <AppRoutes />
            <CookieConsent />
            <CookieConsentTrigger />
            <HubSpotTracking />
          </BrowserRouter>
        </CookieConsentProvider>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
