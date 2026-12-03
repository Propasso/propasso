import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { useEffect, useRef } from "react";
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

// Pauze bovenaan de pagina voordat er naar het anker wordt gescrold (ms).
const ANCHOR_INTRO_DELAY = 700;

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const prevPathname = useRef<string | null>(null);

  useEffect(() => {
    const isNewPage = prevPathname.current !== pathname;
    prevPathname.current = pathname;

    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    // Link met anker (bv. /contact#direct-contact).
    // Nieuwe pagina: eerst bovenaan tonen, dan na een korte pauze vloeiend naar het anker.
    // Zelfde pagina: direct vloeiend naar het anker.
    const id = decodeURIComponent(hash.slice(1));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const cancel = () => {
      cancelled = true;
      clearTimeout(timer);
    };

    const tryScroll = () => {
      if (cancelled) return;
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      } else if (tries++ < 20) {
        timer = setTimeout(tryScroll, 100);
      } else {
        window.scrollTo(0, 0);
      }
    };

    if (isNewPage && !reduceMotion) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      // Wie zelf gaat scrollen, krijgt geen automatische scroll meer.
      window.addEventListener("wheel", cancel, { passive: true, once: true });
      window.addEventListener("touchstart", cancel, { passive: true, once: true });
      window.addEventListener("keydown", cancel, { once: true });
      timer = setTimeout(tryScroll, ANCHOR_INTRO_DELAY);
    } else {
      tryScroll();
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", cancel);
    };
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
