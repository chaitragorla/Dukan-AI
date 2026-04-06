import { Suspense, lazy } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import Landing from "@/pages/Landing";
import { AnimatePresence } from "framer-motion";

// Lazy load app pages
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const VoiceEntry = lazy(() => import("@/pages/VoiceEntry"));
const Alerts = lazy(() => import("@/pages/Alerts"));
const Scanner = lazy(() => import("@/pages/Scanner"));
const Impact = lazy(() => import("@/pages/Impact"));

function AppPages() {
  const location = useLocation();
  return (
    <AppLayout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/voice" element={<VoiceEntry />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="*" element={<div className="p-8 text-center text-xl font-medium">Coming Soon</div>} />
        </Routes>
      </AnimatePresence>
    </AppLayout>
  );
}

export function AppRoutes() {
  const location = useLocation();
  const isAppRoute = location.pathname !== "/";

  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <div className="text-primary font-bold tracking-widest animate-pulse">DUKAN AI</div>
        </div>
      </div>
    }>
      {isAppRoute ? (
        <AppPages />
      ) : (
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Landing />} />
          </Routes>
        </AnimatePresence>
      )}
    </Suspense>
  );
}
