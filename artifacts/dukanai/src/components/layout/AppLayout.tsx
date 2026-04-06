import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Mic, Bell, Camera, TrendingUp, Home, Settings, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Home", path: "/dashboard", icon: Home },
  { name: "Voice", path: "/voice", icon: Mic },
  { name: "Alerts", path: "/alerts", icon: Bell },
  { name: "Scanner", path: "/scanner", icon: Camera },
  { name: "Impact", path: "/impact", icon: TrendingUp },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-[240px] bg-primary text-white fixed top-0 left-0 h-screen z-10">
        <div className="p-6">
          <Link to="/dashboard" className="text-2xl font-bold tracking-tight">DukanAI</Link>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
                  isActive
                    ? "bg-white text-primary shadow-sm"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-6 border-t border-white/10">
          <div className="text-sm font-medium">Raju General Store</div>
          <div className="text-xs text-white/60 mt-1">Kurnool • v1.0.2</div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-[240px] pb-20 md:pb-0 min-h-[100dvh]">
        {/* Topbar */}
        <header className="h-16 bg-primary text-white flex items-center justify-between px-4 md:px-8 sticky top-0 z-10 shadow-sm">
          <div className="font-semibold text-lg flex items-center gap-2">
            Namaste, Raju Bhai <span role="img" aria-label="wave">👋</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-sm text-white/80">Raju General Store, Kurnool</span>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <Settings className="w-5 h-5 text-white/80" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8">
          {children}
        </main>
        
        {/* Global Footer for App Pages */}
        <footer className="py-6 text-center text-sm text-muted-foreground mt-auto">
          DukanAI © 2024 — Built by BYTEFORGEX
        </footer>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border flex items-center justify-around h-16 z-20 px-2 pb-safe shadow-[0_-4px_24px_rgba(0,0,0,0.04)]">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full space-y-1 relative",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-b-full" />
              )}
              <Icon className={cn("w-5 h-5", isActive && "fill-primary/20")} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      
      {/* Mobile FAB for Voice */}
      <Link 
        to="/voice" 
        className="md:hidden fixed bottom-20 right-6 w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-[0_8px_24px_rgba(30,27,75,0.4)] z-30 animate-[pulse_3s_infinite]"
      >
        <Mic className="w-6 h-6" />
      </Link>
    </div>
  );
}
