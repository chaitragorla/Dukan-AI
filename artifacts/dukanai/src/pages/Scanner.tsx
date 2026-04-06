import { useState, useRef, useEffect } from "react";
import { usePostScanBill } from "@workspace/api-client-react";
import { PageTransition } from "@/components/ui/page-transition";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Upload, CheckCircle2, FileText, ChevronRight, Edit2 } from "lucide-react";
import { formatRupee } from "@/lib/utils";
import { Link } from "react-router-dom";

type State = "UPLOAD" | "SCANNING" | "RESULTS" | "SUCCESS";

export default function Scanner() {
  const [state, setState] = useState<State>("UPLOAD");
  const [scanProgress, setScanProgress] = useState(0);
  const [statusText, setStatusText] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scanBill = usePostScanBill();
  const [result, setResult] = useState<any>(null);

  // Mock scanning progress
  useEffect(() => {
    if (state === "SCANNING") {
      setScanProgress(0);
      const startTime = Date.now();
      const duration = 3000;

      const statuses = ["Reading handwriting...", "Identifying items...", "Calculating prices...", "Finalizing..."];

      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min((elapsed / duration) * 100, 100);
        setScanProgress(progress);

        const statusIndex = Math.min(Math.floor((progress / 100) * statuses.length), statuses.length - 1);
        setStatusText(statuses[statusIndex]);

        if (progress >= 100) {
          clearInterval(interval);
          // Actually call the API here to get the fake result
          scanBill.mutate({ data: { filename: "bill.jpg" } }, {
            onSuccess: (data) => {
              setResult(data);
              setState("RESULTS");
            }
          });
        }
      }, 50);

      return () => clearInterval(interval);
    }
  }, [state]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setState("SCANNING");
    }
  };

  return (
    <PageTransition className="max-w-3xl mx-auto pb-24 md:pb-0 min-h-[calc(100vh-100px)] flex flex-col">
      <div className="space-y-1 mb-8">
        <h1 className="text-2xl font-bold text-foreground">Supplier Bill Scanner</h1>
        <p className="text-muted-foreground">Photograph any supplier bill — AI reads it in seconds.</p>
      </div>

      <div className="flex-1 flex flex-col justify-center relative">
        <AnimatePresence mode="wait">
          {state === "UPLOAD" && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center"
            >
              <input 
                type="file" 
                accept="image/*,.pdf" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleFileSelect}
              />
              
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full max-w-md h-[300px] border-2 border-dashed border-primary rounded-2xl bg-secondary flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-primary/5 hover:border-solid group"
              >
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  <Camera className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-2 text-center px-4">Tap to photograph or upload supplier bill</h3>
                <p className="text-sm text-primary/60 font-medium">Supports JPG, PNG, PDF</p>
              </div>

              <div className="mt-8 text-center max-w-sm">
                <p className="text-sm text-muted-foreground">Saves hours of manual data entry. Just snap a photo and DukanAI extracts items, quantities, and prices automatically.</p>
              </div>
            </motion.div>
          )}

          {state === "SCANNING" && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col md:flex-row items-center gap-8 w-full max-w-2xl mx-auto"
            >
              {/* Fake Bill Preview */}
              <div className="w-[200px] h-[280px] bg-white shadow-xl rounded-lg p-4 relative overflow-hidden shrink-0 rotate-[-2deg]">
                <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/50 to-white backdrop-blur-[2px]" />
                <div className="space-y-3 opacity-30">
                  <div className="h-4 bg-gray-800 w-3/4 mx-auto rounded" />
                  <div className="h-2 bg-gray-400 w-1/2 mx-auto rounded mb-6" />
                  {[1,2,3,4,5,6].map(i => (
                    <div key={i} className="flex justify-between">
                      <div className="h-2 bg-gray-600 w-1/2 rounded" />
                      <div className="h-2 bg-gray-600 w-1/4 rounded" />
                    </div>
                  ))}
                </div>
                {/* Scanning Laser line */}
                <motion.div 
                  className="absolute left-0 right-0 h-[2px] bg-primary shadow-[0_0_10px_rgba(30,27,75,0.8)]"
                  style={{ top: `${scanProgress}%` }}
                />
              </div>

              {/* Progress info */}
              <div className="flex-1 w-full space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-success font-medium">
                    <CheckCircle2 className="w-5 h-5" /> Bill uploaded successfully
                  </div>
                  <div className="flex items-center gap-3 text-primary font-bold text-lg">
                    <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    {statusText}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="h-3 bg-secondary rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-primary"
                      style={{ width: `${scanProgress}%` }}
                    />
                  </div>
                  <div className="text-right text-sm font-bold text-primary">{Math.round(scanProgress)}%</div>
                </div>
              </div>
            </motion.div>
          )}

          {state === "RESULTS" && result && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-2xl mx-auto space-y-6"
            >
              <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm">
                <div className="bg-primary text-white p-4 flex items-center justify-between">
                  <div className="font-bold flex items-center gap-2">
                    <FileText className="w-5 h-5" /> Bill Summary
                  </div>
                  <div className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
                    {result.itemCount} items identified
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-secondary/50 text-muted-foreground font-semibold">
                      <tr>
                        <th className="px-4 py-3">Item</th>
                        <th className="px-4 py-3 text-right">Qty</th>
                        <th className="px-4 py-3 text-right">Unit Price</th>
                        <th className="px-4 py-3 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.items.map((item: any, i: number) => (
                        <tr key={i} className="border-b border-border last:border-0 hover:bg-gray-50/50">
                          <td className="px-4 py-3 font-medium capitalize">{item.name}</td>
                          <td className="px-4 py-3 text-right">{item.qty}{item.unit}</td>
                          <td className="px-4 py-3 text-right">{formatRupee(item.unitPrice)}/{item.unit}</td>
                          <td className="px-4 py-3 text-right font-bold">{formatRupee(item.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-secondary/30">
                      <tr>
                        <td colSpan={3} className="px-4 py-4 text-right font-bold text-lg">Total Purchase</td>
                        <td className="px-4 py-4 text-right font-bold text-lg text-primary">{formatRupee(result.total)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => setState("SUCCESS")} className="btn-primary flex-1 py-4 text-lg">
                  Confirm & Update Inventory
                </button>
                <button className="btn-outlined flex items-center justify-center gap-2">
                  <Edit2 className="w-4 h-4" /> Edit Items
                </button>
              </div>
            </motion.div>
          )}

          {state === "SUCCESS" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center max-w-sm mx-auto"
            >
              {/* SVG Checkmark Animation */}
              <div className="mb-6 relative">
                <svg className="w-24 h-24 text-success" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
                  <motion.circle 
                    cx="50" cy="50" r="40"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                  <motion.path 
                    d="M30 50 L45 65 L70 35"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
                  />
                </svg>
                
                {/* Confetti */}
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, x: 0, y: 0 }}
                    animate={{ 
                      scale: [0, 1, 0],
                      x: (Math.random() - 0.5) * 200,
                      y: (Math.random() - 0.5) * 200 - 50
                    }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`absolute top-1/2 left-1/2 w-2 h-2 rounded-full ${['bg-success', 'bg-primary', 'bg-warning'][i%3]}`}
                  />
                ))}
              </div>

              <h2 className="text-3xl font-bold text-success mb-2">Inventory Updated!</h2>
              <p className="text-foreground font-medium mb-1">{result?.itemCount || 4} items added to stock</p>
              <p className="text-muted-foreground mb-10">Total purchase of {formatRupee(result?.total || 758)} logged</p>

              <div className="flex flex-col w-full gap-3">
                <Link to="/dashboard" className="btn-primary flex items-center justify-center gap-2">
                  View Inventory <ChevronRight className="w-4 h-4" />
                </Link>
                <button onClick={() => setState("UPLOAD")} className="btn-outlined">
                  Scan Another Bill
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
