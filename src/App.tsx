import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Emergency from "./pages/Emergency";
import OpenWorld from "./pages/OpenWorld";
import Nowhere from "./pages/Nowhere";
import Communities from "./pages/Communities";
import CommunityDetail from "./pages/CommunityDetail";
import Katta from "./pages/Katta";
import Auth from "./pages/Auth";
import { refreshUser } from "./lib/authService";

const queryClient = new QueryClient();

// reset scroll position on route change
const ScrollToTop = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return <>{children}</>;
};

const App = () => {
  useEffect(() => {
    refreshUser().catch(console.error);

    const updateCursor = (e: MouseEvent) => {
      const dot = document.getElementById("cursor-dot");
      const ring = document.getElementById("cursor-ring");
      if (dot) {
        dot.style.left = e.clientX + "px";
        dot.style.top = e.clientY + "px";
      }
      if (ring) {
        ring.style.left = e.clientX + "px";
        ring.style.top = e.clientY + "px";
      }
    };
    
    window.addEventListener("mousemove", updateCursor);
    return () => window.removeEventListener("mousemove", updateCursor);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <div id="cursor-dot" className="cursor-dot"></div>
        <div id="cursor-ring" className="cursor-ring"></div>
        <BrowserRouter>
          <ScrollToTop>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/katta" element={<Katta />} />
              <Route path="/about" element={<About />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/emergency" element={<Emergency />} />
              <Route path="/openworld" element={<OpenWorld />} />
              <Route path="/nowhere" element={<Nowhere />} />
              <Route path="/communities" element={<Communities />} />
              <Route path="/communities/:id" element={<CommunityDetail />} />
              {/* add all custom routes above the catch-all "*" route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ScrollToTop>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
