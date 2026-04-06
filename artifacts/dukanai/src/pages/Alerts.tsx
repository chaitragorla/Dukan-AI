import { useState } from "react";
import { useGetMandiPrices, useGetDemandForecast } from "@workspace/api-client-react";
import { PageTransition } from "@/components/ui/page-transition";
import { motion } from "framer-motion";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import { formatRupee, cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Plus } from "lucide-react";

export default function Alerts() {
  const [activeTab, setActiveTab] = useState<"mandi" | "demand">("mandi");
  const { data: mandiPrices, isLoading: mandiLoading } = useGetMandiPrices();
  const { data: demandForecast, isLoading: demandLoading } = useGetDemandForecast();
  const { toast } = useToast();

  const handleAddToList = (item: string) => {
    toast({
      title: `${item} added to shopping list ✓`,
      className: "bg-primary text-white border-primary",
    });
  };

  return (
    <PageTransition className="max-w-4xl mx-auto space-y-6 pb-24 md:pb-0">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-foreground">Market Intelligence</h1>
        <p className="text-muted-foreground">Real-time mandi prices + AI demand forecast</p>
        <p className="text-xs text-muted-foreground pt-1">Updated 5 mins ago • Kurnool Mandi</p>
      </div>

      <div className="sticky top-[64px] md:top-16 z-10 bg-background pt-2 pb-4">
        <div className="flex p-1 bg-gray-200 rounded-xl max-w-sm">
          <button
            onClick={() => setActiveTab("mandi")}
            className={cn(
              "flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all",
              activeTab === "mandi" ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Mandi Prices
          </button>
          <button
            onClick={() => setActiveTab("demand")}
            className={cn(
              "flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all",
              activeTab === "demand" ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Demand Forecast
          </button>
        </div>
      </div>

      {activeTab === "mandi" && (
        <div className="space-y-4">
          {mandiLoading ? (
            [1, 2, 3, 4, 5].map(i => <div key={i} className="h-24 bg-gray-200 rounded-2xl animate-pulse" />)
          ) : (
            mandiPrices?.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="dukan-card flex flex-col md:flex-row items-center gap-4 md:gap-6 p-4"
              >
                {/* Left: Emoji */}
                <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center text-3xl shrink-0">
                  {item.emoji}
                </div>

                {/* Center-left: Info */}
                <div className="flex-1 text-center md:text-left min-w-[120px]">
                  <div className="font-bold text-lg">{item.name}</div>
                  <div className="text-xs text-muted-foreground mb-1">{item.location}</div>
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <span className="text-2xl font-bold">{formatRupee(item.price)}</span>
                    <span className="text-sm font-medium text-muted-foreground">/{item.unit}</span>
                  </div>
                  <div className={cn("text-xs font-bold mt-1", item.change < 0 ? "text-success" : "text-destructive")}>
                    {item.change < 0 ? "▼" : "▲"} {formatRupee(Math.abs(item.change))} vs yesterday
                  </div>
                </div>

                {/* Center-right: Sparkline */}
                <div className="w-[120px] h-[48px] shrink-0 my-2 md:my-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={item.sparkline.map((val, idx) => ({ val, index: idx }))}>
                      <Line 
                        type="monotone" 
                        dataKey="val" 
                        stroke={item.change < 0 ? "hsl(var(--success))" : "hsl(var(--destructive))"} 
                        strokeWidth={2} 
                        dot={false}
                        isAnimationActive={true}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Right: Badge & Action */}
                <div className="flex flex-row md:flex-col items-center gap-3 shrink-0 w-full md:w-auto mt-2 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-border">
                  <div className={cn(
                    "px-4 py-1.5 rounded-full text-sm font-bold border",
                    item.recommendation === "BUY" 
                      ? "bg-success-light text-[#065F46] border-success" 
                      : "bg-destructive-light text-[#991B1B] border-destructive"
                  )}>
                    {item.recommendation}
                  </div>
                  <button 
                    onClick={() => handleAddToList(item.name)}
                    className="ml-auto md:ml-0 flex items-center gap-1 text-sm font-medium text-primary hover:bg-secondary px-3 py-1.5 rounded-lg transition-colors border border-transparent hover:border-primary/20"
                  >
                    <Plus className="w-4 h-4" /> Add to List
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}

      {activeTab === "demand" && (
        <div className="space-y-6">
          {demandLoading ? (
            [1, 2, 3].map(i => <div key={i} className="h-40 bg-gray-200 rounded-2xl animate-pulse" />)
          ) : (
            demandForecast?.map((alert, i) => {
              const styles = {
                festival: { bg: "bg-warning-light", border: "border-l-warning", btn: "bg-warning text-warning-foreground hover:bg-warning/90" },
                weather: { bg: "bg-info-light", border: "border-l-info", btn: "bg-info text-white hover:bg-info/90" },
                trend: { bg: "bg-success-light", border: "border-l-success", btn: "bg-success text-white hover:bg-success/90" }
              }[alert.type];

              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={cn("bg-white border border-border border-l-4 rounded-xl p-5 shadow-sm", styles.border)}
                >
                  <div className={cn("p-4 rounded-xl mb-4", styles.bg)}>
                    <h3 className="font-bold text-lg text-foreground mb-1">{alert.title}</h3>
                    <p className="text-sm font-medium text-foreground/80">{alert.subtitle}</p>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {alert.items.map((item, idx) => (
                        <div key={idx} className="bg-gray-100 px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2">
                          {item.name} <span className="text-primary">{item.extra}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      alert.items.forEach((item, idx) => {
                        setTimeout(() => handleAddToList(item.name), idx * 200);
                      });
                    }}
                    className={cn("w-full py-2.5 rounded-lg font-bold transition-all", styles.btn)}
                  >
                    {alert.type === "trend" ? "Stock Up Now" : "Add All to Shopping List"}
                  </button>
                </motion.div>
              );
            })
          )}
        </div>
      )}
    </PageTransition>
  );
}
