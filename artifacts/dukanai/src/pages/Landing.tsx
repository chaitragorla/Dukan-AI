import { Link } from "react-router-dom";
import { PageTransition } from "@/components/ui/page-transition";
import { CountUp } from "@/components/ui/count-up";
import { motion } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Landing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <PageTransition className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border h-16 flex items-center justify-between px-6 md:px-12">
        <div className="text-2xl font-bold text-primary tracking-tight">DukanAI</div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm">
          <a href="#features" className="text-foreground hover:text-primary transition-colors">Features</a>
          <a href="#how-it-works" className="text-foreground hover:text-primary transition-colors">How It Works</a>
          <a href="#impact" className="text-foreground hover:text-primary transition-colors">Impact</a>
        </div>
        
        <div className="hidden md:block">
          <Link to="/dashboard" className="btn-primary">Enter App →</Link>
        </div>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(true)}>
          <Menu className="w-6 h-6 text-primary" />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col p-6 animate-in slide-in-from-right">
          <div className="flex items-center justify-between mb-12">
            <div className="text-2xl font-bold text-primary tracking-tight">DukanAI</div>
            <button className="p-2" onClick={() => setMobileMenuOpen(false)}>
              <X className="w-6 h-6 text-primary" />
            </button>
          </div>
          <div className="flex flex-col gap-6 text-2xl font-medium">
            <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
            <a href="#impact" onClick={() => setMobileMenuOpen(false)}>Impact</a>
            <Link to="/dashboard" className="btn-primary text-center mt-8 text-lg" onClick={() => setMobileMenuOpen(false)}>Enter App →</Link>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="min-h-[90vh] flex flex-col md:flex-row items-center px-6 md:px-12 max-w-7xl mx-auto py-12 gap-12">
        <div className="flex-1 space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
              Apni Dukan,<br />
              <span className="text-primary">Apni Awaaz</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-[500px] leading-relaxed">
              India's first voice-first AI assistant for kirana store owners. Speak in Telugu, Hindi, or Tamil — DukanAI does the rest.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["Telugu", "Hindi", "Tamil", "Kannada"].map((lang) => (
              <span key={lang} className="bg-secondary text-primary px-3 py-1 rounded-full text-sm font-medium border border-primary/10">
                🎤 {lang}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link to="/voice" className="btn-primary text-lg px-8 py-4 text-center">Try Demo →</Link>
            <a href="#how-it-works" className="btn-outlined text-lg px-8 py-4 text-center">See How It Works</a>
          </div>
        </div>

        <div className="flex-1 flex justify-center relative w-full h-[550px]">
          {/* Phone Frame */}
          <div className="w-[260px] h-[520px] bg-white border-[8px] border-primary rounded-[40px] shadow-[0_32px_64px_rgba(30,27,75,0.25)] overflow-hidden relative z-10 flex flex-col">
            <div className="bg-primary h-12 flex items-center px-4 justify-between text-white text-xs font-semibold">
              <span>9:41</span>
              <div className="flex gap-1">
                <div className="w-4 h-3 border border-white rounded-[2px]" />
              </div>
            </div>
            <div className="flex-1 bg-background p-4 relative overflow-hidden">
              <div className="animate-[scrollUp_6s_linear_infinite] space-y-3 absolute top-full w-[calc(100%-2rem)]">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="bg-white p-3 rounded-xl border border-border shadow-sm space-y-2">
                    <div className="flex justify-between">
                      <div className="w-20 h-4 bg-secondary rounded" />
                      <div className="w-12 h-4 bg-success/20 rounded" />
                    </div>
                    <div className="w-3/4 h-3 bg-muted/20 rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating Cards */}
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 -left-8 md:left-0 z-20 bg-white border-l-4 border-success p-3 rounded-xl shadow-xl font-bold text-success text-sm whitespace-nowrap"
          >
            ₹2,340 today
          </motion.div>
          <motion.div 
            animate={{ y: [0, 15, 0] }} 
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-1/2 -right-4 md:-right-8 z-20 bg-primary text-white p-3 rounded-xl shadow-xl font-medium text-sm whitespace-nowrap"
          >
            🎤 Aloo becha!
          </motion.div>
          <motion.div 
            animate={{ y: [0, -15, 0] }} 
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-1/4 -left-4 md:-left-12 z-20 bg-warning-light border border-warning text-warning-foreground p-3 rounded-xl shadow-xl font-bold text-sm whitespace-nowrap"
          >
            BUY Tomato ₹28
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-background py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Everything your store needs</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Powered by AI, designed for simplicity.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Voice Logging", desc: "Just speak what you sold. AI categorizes and totals the amounts automatically.", icon: "🎤" },
              { title: "Mandi Alerts", desc: "Get real-time market prices and AI demand forecasts before you buy inventory.", icon: "📈" },
              { title: "Bill Scanner", desc: "Photograph supplier bills. We read the handwriting and update your stock in seconds.", icon: "📸" }
            ].map((f, i) => (
              <div key={i} className="dukan-card hover:border-l-[3px] hover:border-l-primary group cursor-default">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white py-24 px-6 md:px-12">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-16">How It Works</h2>
          
          <div className="flex flex-col md:flex-row items-center justify-between relative">
            <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-[2px] border-t-2 border-dashed border-primary/20 z-0" />
            
            {[
              { step: 1, title: "Speak", desc: "\"2 kilo aloo ₹40 mein\"" },
              { step: 2, title: "AI Understands", desc: "Translates to item, qty, rate" },
              { step: 3, title: "Get Results", desc: "Sales logged instantly" }
            ].map((s, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center bg-white p-4 w-full md:w-1/3 my-4 md:my-0">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-lg">
                  {s.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground font-medium">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section id="impact" className="bg-primary text-white py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {[
              { end: 12, suffix: "M+", label: "Stores" },
              { end: 4200, prefix: "₹", label: "Avg Saved/Month", format: true },
              { end: 6, label: "Languages" },
              { end: 0, label: "App Downloads" }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="text-4xl md:text-6xl font-extrabold tracking-tight">
                  {stat.format ? <CountUp end={stat.end} prefix={stat.prefix} suffix={stat.suffix} /> : stat.prefix}{stat.format ? "" : stat.end}{stat.suffix}
                </div>
                <div className="text-primary-foreground/80 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { q: "Pehle sab diary mein likhta tha. Ab sirf bolna padta hai.", a: "Raju Sharma, Kurnool" },
              { q: "Mandi price alert ne mujhe ₹800 bachaye ek hafte mein.", a: "Sunita Devi, Hyderabad" },
              { q: "Bill scanner magic hai. 2 minute mein sab ho jaata hai.", a: "Ramesh Kumar, Vijayawada" }
            ].map((t, i) => (
              <div key={i} className="dukan-card bg-background">
                <div className="text-warning text-lg mb-4 tracking-widest">★★★★★</div>
                <p className="text-lg font-medium text-foreground mb-6 leading-relaxed">"{t.q}"</p>
                <p className="text-muted-foreground font-medium">— {t.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12 px-6 md:px-12 text-center">
        <div className="text-2xl font-bold mb-4">DukanAI</div>
        <p className="text-white/80 font-medium mb-8">Built with love for Bharat's kirana owners</p>
        <p className="text-white/60 text-sm">© 2024 DukanAI. Made in India 🇮🇳</p>
      </footer>

      <style>{`
        @keyframes scrollUp {
          from { transform: translateY(0); }
          to { transform: translateY(-100%); }
        }
      `}</style>
    </PageTransition>
  );
}
