import { PageTransition } from "@/components/ui/page-transition";
import { CountUp } from "@/components/ui/count-up";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { formatRupee } from "@/lib/utils";
import { Link } from "react-router-dom";

const SAVINGS_DATA = [
  { name: "Week 1", amount: 800 },
  { name: "Week 2", amount: 1900 },
  { name: "Week 3", amount: 3100 },
  { name: "Week 4", amount: 4200 },
];

export default function Impact() {
  return (
    <PageTransition className="pb-24 md:pb-0 min-h-screen bg-background -mx-4 -mt-4 md:-mx-8 md:-mt-8">
      {/* Hero Section */}
      <section className="bg-primary text-white py-16 px-6 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[150%] bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[40%] h-[100%] bg-success/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10 text-center md:text-left">
          <div className="inline-block bg-white/10 px-3 py-1 rounded-full text-xs font-bold tracking-wider mb-6 border border-white/20">
            YOUR STORE THIS MONTH
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div>
              <div className="text-6xl md:text-[80px] font-extrabold tracking-tighter leading-none mb-2">
                <CountUp end={4200} prefix="₹" />
              </div>
              <div className="text-xl text-white/80 font-medium">Saved by Raju General Store, Kurnool</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: "Smarter buying", amount: 2100, icon: "🛒" },
              { label: "Waste reduced", amount: 1400, icon: "♻️" },
              { label: "Udhaar recovered", amount: 700, icon: "💰" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="bg-white rounded-xl p-4 flex items-center justify-between shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{stat.icon}</span>
                  <span className="font-semibold text-primary">{stat.label}</span>
                </div>
                <span className="font-bold text-success text-lg">{formatRupee(stat.amount)}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chart Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center md:text-left">Your savings are growing every week</h2>
          
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SAVINGS_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--success))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--success))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(val) => `₹${val/1000}k`} />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-primary text-white p-3 rounded-lg shadow-xl font-medium">
                          <div className="text-xs text-white/70 mb-1">{label} Total</div>
                          <div className="text-xl font-bold text-success-light">{formatRupee(payload[0].value as number)}</div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="hsl(var(--success))" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorAmount)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* National Impact */}
      <section className="bg-background py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-foreground mb-12 tracking-tight">If every kirana used DukanAI...</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { value: "₹50,400 Cr", label: "saved across India's 12M stores per year" },
              { value: "1.2 Billion kg", label: "less food wasted through better forecasting" },
              { value: "40M+ families", label: "gain financial clarity and stability" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white p-6 rounded-2xl border border-border shadow-sm flex flex-col items-center justify-center text-center h-full"
              >
                <div className="text-3xl font-black text-primary mb-3">{stat.value}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <p className="text-xl text-muted-foreground italic font-medium max-w-2xl mx-auto">
            "DukanAI isn't just an app. It's infrastructure for Bharat's economy."
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12">Join 10,000+ stores growing with AI</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { q: "Pehle sab diary mein likhta tha. Ab sirf bolna padta hai.", a: "Raju Sharma, Kurnool" },
              { q: "Mandi price alert ne mujhe ₹800 bachaye ek hafte mein.", a: "Sunita Devi, Hyderabad" },
              { q: "Bill scanner magic hai. 2 minute mein sab ho jaata hai.", a: "Ramesh Kumar, Vijayawada" }
            ].map((t, i) => (
              <div key={i} className="dukan-card bg-background">
                <div className="text-warning text-lg mb-3 tracking-widest">★★★★★</div>
                <p className="text-sm font-medium text-foreground mb-4 leading-relaxed">"{t.q}"</p>
                <p className="text-xs text-muted-foreground font-medium">— {t.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary text-white py-20 px-6 text-center">
        <div className="text-3xl font-bold mb-2">DukanAI</div>
        <p className="text-xl text-white/80 font-medium mb-1">Built for Bharat. Powered by AI.</p>
        <p className="text-sm text-white/50 mb-10">Team BYTEFORGEX</p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
          <Link to="/" className="btn-outlined text-white border-white/30 hover:bg-white/10 w-full sm:w-auto">
            Back to Home
          </Link>
          <Link to="/voice" className="btn-primary bg-white text-primary hover:bg-white/90 hover:scale-105 w-full sm:w-auto">
            Try Demo
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
