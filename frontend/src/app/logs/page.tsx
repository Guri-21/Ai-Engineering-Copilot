"use client";

import { useState } from "react";
import { UploadCloud, FileText, AlertTriangle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LogsPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const startAnalysis = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    setAnalysis(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const resp = await fetch("/api/logs", {
        method: "POST",
        body: formData,
      });

      if (!resp.ok) {
        throw new Error("Failed to analyze logs");
      }

      const data = await resp.json();
      setAnalysis(data);
    } catch (err) {
      console.error(err);
      setAnalysis({
        status: "Analysis Failed",
        issues: [{ type: "Server Error", desc: "Could not reach the log analysis API." }],
        suggestions: ["Check Next.js backend logs."],
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="p-10 space-y-10 relative h-full">
      {/* Background Elements */}
      <div className="absolute top-[10%] left-[20%] w-[300px] h-[300px] bg-pink-600/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
         <h2 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-zinc-500">
           Anomaly Detector
         </h2>
         <p className="text-zinc-500 mt-2 text-lg font-light tracking-wide">
           Upload high-volume cluster logs for immediate AI RCA.
         </p>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        {/* Upload Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="glass-panel p-10 rounded-[2rem] border border-white/5 flex flex-col items-center text-center justify-center min-h-[450px]"
        >
          <div className="flex-1 w-full flex flex-col justify-center items-center">
             <div className="w-24 h-24 bg-gradient-to-br from-pink-500/20 to-rose-500/20 text-pink-400 rounded-3xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(236,72,153,0.15)] ring-1 ring-pink-500/30">
               <UploadCloud className="w-10 h-10" />
             </div>
             
             <h3 className="text-2xl font-semibold mb-2 text-zinc-200">Ingest Logs</h3>
             <p className="text-zinc-500 mb-8 max-w-sm tracking-wide">
               Drag and drop or browse for raw `.log`, `.txt`, or stdout files.
             </p>
             
             <label className="cursor-pointer group relative">
               <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-rose-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
               <div className="relative bg-zinc-900 border border-white/10 text-white px-8 py-4 rounded-xl font-medium tracking-widest text-sm hover:bg-zinc-800 transition overflow-hidden">
                 Select File
                 <input type="file" className="hidden" accept=".log,.txt" onChange={handleFileUpload} />
               </div>
             </label>

             {file && (
               <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-8 flex flex-col items-center w-full max-w-sm">
                 <div className="flex items-center space-x-3 text-sm text-zinc-300 bg-black/40 p-4 rounded-2xl w-full border border-white/5 shadow-inner">
                   <FileText className="w-5 h-5 text-pink-400" />
                   <span className="truncate flex-1 tracking-wider text-left">{file.name}</span>
                 </div>
                 
                 <button
                   onClick={startAnalysis}
                   disabled={isAnalyzing}
                   className="mt-6 w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white px-6 py-4 rounded-xl font-semibold tracking-widest uppercase text-sm shadow-[0_0_20px_rgba(244,63,94,0.3)] hover:shadow-[0_0_30px_rgba(244,63,94,0.5)] transition disabled:opacity-50 disabled:grayscale"
                 >
                   {isAnalyzing ? "Processing Semantic Vectors..." : "Run Diagnostic"}
                 </button>
               </motion.div>
             )}
          </div>
        </motion.div>

        {/* Results Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="glass border border-white/5 p-8 rounded-[2rem] flex flex-col h-full min-h-[450px]"
        >
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
             <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 to-zinc-500">
               Diagnostic Output
             </h3>
             <span className="bg-zinc-800 border border-white/10 text-zinc-400 text-xs px-3 py-1 rounded-full uppercase tracking-widest">
               Vercel Edge
             </span>
          </div>
          
          <div className="flex-1 flex flex-col">
            {!analysis && !isAnalyzing && (
              <div className="flex flex-col items-center justify-center flex-1 text-zinc-600 space-y-4">
                <FileText className="w-16 h-16 opacity-20" />
                <p className="tracking-wide text-sm uppercase">Awaiting ingested payload...</p>
              </div>
            )}

            {isAnalyzing && (
              <div className="flex flex-col items-center justify-center flex-1 text-pink-500 space-y-6">
                <div className="relative">
                   <div className="absolute inset-0 rounded-full border-t-2 border-pink-500 animate-[spin_2s_linear_infinite] w-12 h-12" />
                   <div className="rounded-full border-b-2 border-rose-500 animate-[spin_1.5s_linear_infinite] w-12 h-12" />
                </div>
                <p className="animate-pulse tracking-widest uppercase text-sm font-semibold text-pink-400">Embedding Logs via Model...</p>
              </div>
            )}

            <AnimatePresence>
              {analysis && !isAnalyzing && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8 h-full flex flex-col"
                >
                  <div className="flex items-center space-x-4 bg-red-500/10 p-5 rounded-2xl border border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.1)]">
                    <div className="bg-red-500/20 p-2 rounded-xl">
                      <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0" />
                    </div>
                    <span className="font-bold text-red-200 tracking-wide text-lg">{analysis.status}</span>
                  </div>

                  <div className="flex-1 space-y-8">
                    <div>
                      <h4 className="text-[11px] font-bold uppercase text-zinc-500 mb-4 tracking-[0.2em]">Causation Vectors</h4>
                      <ul className="space-y-4">
                        {analysis.issues.map((i: any, idx: number) => (
                          <li key={idx} className="bg-black/40 p-4 rounded-2xl border border-white/5 shadow-inner">
                            <strong className="block text-red-300 font-bold mb-1 tracking-wide">{i.type}</strong>
                            <span className="text-zinc-400 text-sm font-light leading-relaxed">{i.desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-[11px] font-bold uppercase text-zinc-500 mb-4 tracking-[0.2em]">Remediation Actions</h4>
                      <ul className="space-y-3">
                        {analysis.suggestions.map((s: string, idx: number) => (
                          <li key={idx} className="flex items-start space-x-3 text-emerald-400 bg-emerald-500/5 border border-emerald-500/20 p-4 rounded-xl shadow-sm">
                            <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-500" />
                            <span className="text-sm font-light tracking-wide">{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <button className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold uppercase tracking-widest rounded-2xl text-white bg-zinc-800 hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all border-emerald-500/30 hover:border-emerald-500 glow-text overflow-hidden">
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-emerald-600/0 via-emerald-600/20 to-emerald-600/0 -translate-x-[100%] group-hover:animate-[shimmer_1.5s_infinite]" />
                      Deploy Target Fix Script
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
