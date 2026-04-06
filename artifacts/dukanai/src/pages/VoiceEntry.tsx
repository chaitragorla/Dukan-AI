import { useState, useEffect, useRef } from "react";
import { usePostVoiceLog, useGetVoiceEntries, useDeleteVoiceEntry, getGetVoiceEntriesQueryKey } from "@workspace/api-client-react";
import { PageTransition } from "@/components/ui/page-transition";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Check, X, Trash2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { formatRupee } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

type State = "IDLE" | "RECORDING" | "PROCESSING" | "SUCCESS" | "ERROR";

const LANGUAGES = ["Telugu", "Hindi", "Tamil", "Kannada", "Marathi"];

export default function VoiceEntry() {
  const [state, setState] = useState<State>("IDLE");
  const [activeLang, setActiveLang] = useState("Hindi");
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  
  const { data: entries, isLoading: entriesLoading } = useGetVoiceEntries();
  const voiceLog = usePostVoiceLog();
  const deleteEntry = useDeleteVoiceEntry();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Mock recording
  useEffect(() => {
    if (state === "RECORDING") {
      setTranscript("");
      const words = ["2", "kilo", "aloo", "becha", "40", "rupaye", "mein"];
      let i = 0;
      const interval = setInterval(() => {
        if (i < words.length) {
          setTranscript(prev => prev + (prev ? " " : "") + words[i]);
          i++;
        } else {
          clearInterval(interval);
          setState("PROCESSING");
        }
      }, 350); // 350ms per word = ~2.5s total

      return () => clearInterval(interval);
    }
  }, [state]);

  // Mock processing
  useEffect(() => {
    if (state === "PROCESSING") {
      voiceLog.mutate({ data: { transcript: transcript || "2 kilo aloo 40 rupaye" } }, {
        onSuccess: (data) => {
          setTimeout(() => {
            setResult(data);
            setState("SUCCESS");
            queryClient.invalidateQueries({ queryKey: getGetVoiceEntriesQueryKey() });
          }, 1500);
        },
        onError: () => {
          setTimeout(() => {
            setState("ERROR");
          }, 1500);
        }
      });
    }
  }, [state]);

  // Success toast
  useEffect(() => {
    if (state === "SUCCESS" && result) {
      const timer = setTimeout(() => {
        toast({
          title: `${formatRupee(result.total)} added to today's sales ✓`,
          className: "bg-success text-success-foreground border-success",
        });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [state, result]);

  const handleMicClick = () => {
    if (state === "IDLE" || state === "ERROR" || state === "SUCCESS") {
      setState("RECORDING");
    }
  };

  const handleDelete = () => {
    if (deleteId) {
      deleteEntry.mutate({ id: deleteId }, {
        onSuccess: () => {
          setDeleteId(null);
          queryClient.invalidateQueries({ queryKey: getGetVoiceEntriesQueryKey() });
          toast({ title: "Entry deleted" });
        }
      });
    }
  };

  return (
    <PageTransition className="max-w-3xl mx-auto pb-24 md:pb-0 flex flex-col min-h-[calc(100vh-100px)]">
      {/* Languages Sticky Top */}
      <div className="sticky top-16 md:top-0 bg-background/80 backdrop-blur-md z-10 py-4 flex flex-wrap justify-center gap-2">
        {LANGUAGES.map(lang => (
          <button
            key={lang}
            onClick={() => setActiveLang(lang)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeLang === lang 
                ? "bg-primary text-white shadow-md scale-105" 
                : "bg-secondary text-primary hover:bg-primary/20"
            }`}
          >
            {lang}
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center py-12 px-4 relative min-h-[400px]">
        {/* Main Circle Area */}
        <AnimatePresence mode="wait">
          {state === "IDLE" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex flex-col items-center"
            >
              <div className="relative cursor-pointer group" onClick={handleMicClick}>
                <div className="absolute inset-0 bg-primary rounded-full animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] opacity-20 group-hover:opacity-40" />
                <div className="w-[160px] h-[160px] bg-primary rounded-full flex items-center justify-center shadow-xl transition-transform group-hover:scale-105">
                  <Mic className="w-16 h-16 text-white" />
                </div>
              </div>
              <h2 className="text-xl font-bold mt-8 text-foreground">Tap to speak in your language</h2>
              <p className="text-sm text-muted-foreground italic mt-2">Try: "Do kilo aloo becha chalis rupaye mein"</p>
            </motion.div>
          )}

          {state === "RECORDING" && (
            <motion.div
              key="recording"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex flex-col items-center"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-destructive rounded-full animate-[ping_1.5s_ease-out_infinite] opacity-30" />
                <div className="absolute inset-0 bg-destructive rounded-full animate-[ping_1.5s_ease-out_infinite_0.5s] opacity-20" />
                <div className="w-[160px] h-[160px] bg-primary border-[3px] border-destructive rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(239,68,68,0.5)]">
                  <Mic className="w-16 h-16 text-white animate-pulse" />
                </div>
              </div>
              
              <h2 className="text-xl font-bold mt-8 text-destructive flex items-center gap-1">
                Listening<span className="animate-bounce">...</span>
              </h2>
              
              {/* Waveform */}
              <div className="flex items-center gap-1 mt-6 h-12">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [4, Math.random() * 36 + 4, 4] }}
                    transition={{ duration: 0.5 + Math.random() * 0.5, repeat: Infinity }}
                    className="w-1.5 bg-primary rounded-full"
                  />
                ))}
              </div>
              
              <div className="mt-6 text-lg font-medium text-foreground min-h-[2rem]">
                {transcript}
              </div>
            </motion.div>
          )}

          {state === "PROCESSING" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex flex-col items-center"
            >
              <div className="w-[160px] h-[160px] bg-primary rounded-full flex items-center justify-center relative">
                <div className="absolute inset-[-4px] border-4 border-transparent border-t-secondary border-r-secondary rounded-full animate-spin" />
                <Mic className="w-16 h-16 text-white opacity-50" />
              </div>
              <h2 className="text-xl font-bold mt-8 text-primary">Processing with AI...</h2>
              <p className="text-sm text-muted-foreground mt-2">Understanding your request...</p>
            </motion.div>
          )}

          {state === "SUCCESS" && result && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0.4 }}
              className="w-full max-w-md flex flex-col items-center"
            >
              {/* Confetti (CSS-based) */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                {[...Array(15)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ y: "50%", x: "50%", opacity: 1 }}
                    animate={{ 
                      y: `-${Math.random() * 100 + 50}%`, 
                      x: `${Math.random() * 100 - 50}%`,
                      opacity: 0,
                      rotate: Math.random() * 360
                    }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`absolute top-1/2 left-1/2 w-3 h-3 rounded-full ${['bg-primary', 'bg-success', 'bg-warning'][i%3]}`}
                  />
                ))}
              </div>

              <div className="w-[120px] h-[120px] bg-success rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.4)] mb-8 z-10">
                <Check className="w-16 h-16 text-white" />
              </div>
              
              <div className="w-full bg-success-light border border-success rounded-2xl p-6 shadow-xl relative z-10">
                <div className="text-success font-bold flex items-center justify-center gap-2 mb-6 text-lg">
                  <Check className="w-5 h-5" /> Logged Successfully
                </div>
                
                <div className="space-y-3 mb-6 bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-muted-foreground">Item</span>
                    <span className="font-bold capitalize">{result.item}</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-muted-foreground">Quantity</span>
                    <span className="font-bold">{result.qty} {result.unit}</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-muted-foreground">Rate</span>
                    <span className="font-bold">{formatRupee(result.price)}/{result.unit}</span>
                  </div>
                  <div className="flex justify-between text-lg pt-1">
                    <span className="font-bold text-foreground">Total</span>
                    <span className="font-bold text-success">{formatRupee(result.total)}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button onClick={() => setState("IDLE")} className="btn-outlined flex-1 text-success border-success hover:bg-success hover:text-white">
                    Log Another Entry
                  </button>
                  <Link to="/dashboard" className="btn-primary flex-1 text-center bg-success hover:bg-success/90">
                    View Dashboard
                  </Link>
                </div>
              </div>
            </motion.div>
          )}

          {state === "ERROR" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center"
            >
              <div className="w-[160px] h-[160px] bg-destructive rounded-full flex items-center justify-center shadow-xl">
                <X className="w-20 h-20 text-white" />
              </div>
              
              <div className="mt-8 bg-destructive-light border border-destructive rounded-xl p-6 text-center max-w-sm">
                <p className="text-destructive font-bold text-lg mb-4">Could not understand. Please try again.</p>
                <button onClick={() => setState("IDLE")} className="btn-primary bg-destructive hover:bg-destructive/90 w-full">
                  Try Again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Recent Entries */}
      <div className="mt-12">
        <h3 className="text-lg font-bold text-foreground mb-4">Recent Entries</h3>
        {entriesLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => <div key={i} className="h-16 bg-gray-100 rounded-xl animate-pulse" />)}
          </div>
        ) : (
          <div className="space-y-3">
            {entries?.map((entry, i) => (
              <motion.div 
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between p-4 bg-white border border-border rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-xl">
                    🛍️
                  </div>
                  <div>
                    <div className="font-bold text-foreground capitalize">
                      {entry.qty}{entry.unit} {entry.item} <span className="text-muted-foreground font-normal text-sm">@ {formatRupee(entry.price)}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">{entry.timeAgo}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="font-bold text-success text-lg">{formatRupee(entry.total)}</div>
                  <button 
                    onClick={() => setDeleteId(entry.id)}
                    className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive-light rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Modal */}
      <AnimatePresence>
        {deleteId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl"
            >
              <h3 className="text-lg font-bold text-foreground mb-2">Delete this entry?</h3>
              <p className="text-muted-foreground mb-6 text-sm">This action cannot be undone and will update your sales totals.</p>
              <div className="flex justify-end gap-3">
                <button onClick={() => setDeleteId(null)} className="px-4 py-2 rounded-lg text-foreground font-medium hover:bg-gray-100 transition-colors">
                  Cancel
                </button>
                <button onClick={handleDelete} disabled={deleteEntry.isPending} className="px-4 py-2 rounded-lg bg-destructive text-white font-medium hover:bg-destructive/90 transition-colors">
                  {deleteEntry.isPending ? "Deleting..." : "Delete"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
