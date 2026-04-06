import { useState } from "react";
import { useGetDashboardStats, useGetRecentActivity, useGetUdhaarLedger, usePostSendReminder, getGetDashboardStatsQueryKey } from "@workspace/api-client-react";
import { PageTransition } from "@/components/ui/page-transition";
import { CountUp } from "@/components/ui/count-up";
import { formatRupee } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Clock } from "lucide-react";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: activity, isLoading: activityLoading } = useGetRecentActivity();
  const { data: udhaar, isLoading: udhaarLoading } = useGetUdhaarLedger();
  const sendReminder = usePostSendReminder();
  const { toast } = useToast();

  const handleRemind = (name: string, amount: number) => {
    sendReminder.mutate({ data: { name, amount } }, {
      onSuccess: () => {
        toast({
          title: `WhatsApp reminder sent to ${name} ✓`,
          className: "bg-success text-success-foreground border-success",
        });
      }
    });
  };

  const isLoading = statsLoading || activityLoading || udhaarLoading;

  if (isLoading) {
    return (
      <PageTransition className="space-y-6">
        <div className="w-full h-12 bg-warning-light rounded-lg animate-pulse" />
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <div key={i} className="h-32 bg-gray-200 rounded-2xl animate-pulse" />)}
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="h-64 bg-gray-200 rounded-2xl animate-pulse" />
          <div className="h-64 bg-gray-200 rounded-2xl animate-pulse" />
        </div>
        <div className="h-64 bg-gray-200 rounded-2xl animate-pulse" />
      </PageTransition>
    );
  }

  return (
    <PageTransition className="space-y-6 pb-24 md:pb-0">
      {/* Alert Banner */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-warning-light border border-warning rounded-xl p-4 flex items-center justify-between"
      >
        <div className="flex items-center gap-2 text-warning-foreground font-medium">
          📉 Tomato prices dropped 18% today — Good time to buy!
        </div>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="dukan-card">
          <div className="text-muted-foreground font-medium mb-2">Today's Sales</div>
          <div className="text-4xl font-bold text-foreground mb-2"><CountUp end={stats?.sales || 0} prefix="₹" /></div>
          <div className="text-success text-sm font-medium flex items-center gap-1">
            <TrendingUp className="w-4 h-4" /> ↑12% vs yesterday
          </div>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.17 }} className="dukan-card">
          <div className="text-muted-foreground font-medium mb-2">Items Sold</div>
          <div className="text-4xl font-bold text-foreground mb-2"><CountUp end={stats?.items || 0} /></div>
          <div className="text-success text-sm font-medium flex items-center gap-1">
            <TrendingUp className="w-4 h-4" /> ↑5 items
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }} className="dukan-card">
          <div className="text-muted-foreground font-medium mb-2">Udhaar Pending</div>
          <div className="text-4xl font-bold text-destructive mb-2"><CountUp end={stats?.udhaar || 0} prefix="₹" /></div>
          <div className="text-destructive text-sm font-medium flex items-center gap-1">
            Collect soon
          </div>
        </motion.div>
      </div>

      {/* Two Columns */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Top Selling */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="dukan-card">
          <h2 className="text-lg font-bold text-foreground mb-6">Top Selling Today</h2>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats?.topSelling || []} layout="vertical" margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip cursor={{ fill: 'transparent' }} content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white p-3 border border-border rounded-lg shadow-lg text-sm font-medium">
                        {data.name}: {data.qty}{data.unit}
                      </div>
                    );
                  }
                  return null;
                }} />
                <Bar dataKey="qty" radius={[0, 4, 4, 0]} animationDuration={1500}>
                  {(stats?.topSelling || []).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--primary))' : 'hsl(var(--primary)/0.4)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Udhaar Ledger */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.37 }} className="dukan-card flex flex-col h-full">
          <h2 className="text-lg font-bold text-foreground mb-4">Udhaar Ledger</h2>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2">
            {udhaar?.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                    {entry.initials}
                  </div>
                  <div>
                    <div className="font-bold text-foreground">{entry.name}</div>
                    <div className="text-xs text-muted-foreground">{entry.daysAgo} days ago</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="font-bold text-destructive">{formatRupee(entry.amount)}</div>
                  <button 
                    onClick={() => handleRemind(entry.name, entry.amount)}
                    disabled={sendReminder.isPending}
                    className="text-xs font-semibold bg-primary text-white px-3 py-1.5 rounded-lg hover:bg-[#3730A3] transition-colors"
                  >
                    Remind
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.44 }} className="dukan-card">
        <h2 className="text-lg font-bold text-foreground mb-6">Recent Activity</h2>
        <div className="relative pl-6 border-l-2 border-primary/20 space-y-8">
          {activity?.map((entry, index) => (
            <motion.div 
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + (index * 0.1) }}
              className="relative"
            >
              <div className="absolute -left-[31px] top-1 w-3 h-3 bg-primary rounded-full ring-4 ring-white" />
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm font-medium text-foreground">{entry.description}</div>
                  <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {entry.timeAgo}
                  </div>
                </div>
                <div className="font-bold text-success">+{formatRupee(entry.amount)}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </PageTransition>
  );
}
