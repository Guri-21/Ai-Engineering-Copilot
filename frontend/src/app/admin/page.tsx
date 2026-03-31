"use client";

import { Activity, Server, Database, Globe, AlertTriangle, ShieldCheck, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminPage() {
  const services = [
    { name: "Global Edge Router", status: "Healthy", uptime: "99.99%", latency: "24ms", icon: Globe, color: "text-blue-400", bg: "bg-blue-500/10" },
    { name: "Core Inference API", status: "Healthy", uptime: "99.95%", latency: "115ms", icon: Server, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { name: "Model Orchestrator", status: "Degraded", uptime: "98.50%", latency: "850ms", icon: Activity, color: "text-yellow-400", bg: "bg-yellow-500/10" },
    { name: "Relational Store", status: "Healthy", uptime: "99.99%", latency: "12ms", icon: Database, color: "text-blue-400", bg: "bg-blue-500/10" },
    { name: "Vector Data Layer", status: "Healthy", uptime: "100%", latency: "45ms", icon: Database, color: "text-violet-400", bg: "bg-violet-500/10" },
  ];

  return (
    <div className="p-10 space-y-10 relative h-full">
      {/* Background Elements */}
      <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] bg-emerald-600/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
         <h2 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-zinc-500">
           Fleet Control
         </h2>
         <p className="text-zinc-500 mt-2 text-lg font-light tracking-wide">
           Infrastructure topology and AI Service mesh health.
         </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Service Health List */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="lg:col-span-2 glass-panel p-8 rounded-[2rem] border border-white/5"
        >
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
            <h3 className="font-bold text-xl flex items-center bg-clip-text text-transparent bg-gradient-to-r from-emerald-200 to-teal-400">
              <ShieldCheck className="w-6 h-6 mr-3 text-emerald-400" /> Mesh Status
            </h3>
            <span className="text-xs tracking-widest uppercase font-semibold text-emerald-500 animate-pulse">Live Output</span>
          </div>

          <div className="overflow-x-auto w-full">
            <table className="w-full text-left">
              <thead className="text-[10px] uppercase text-zinc-500 tracking-[0.2em]">
                <tr>
                  <th className="px-6 py-4 font-bold border-b border-white/5">Topology Node</th>
                  <th className="px-6 py-4 font-bold border-b border-white/5">Status Code</th>
                  <th className="px-6 py-4 font-bold border-b border-white/5">SLO Uptime</th>
                  <th className="px-6 py-4 font-bold border-b border-white/5 text-right">P99 Latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {services.map((svc, idx) => (
                  <motion.tr 
                    initial={{ opacity: 0, x: -10 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    transition={{ delay: 0.2 + (idx * 0.1) }}
                    key={svc.name} 
                    className="hover:bg-white/[0.02] transition-colors group"
                  >
                    <td className="px-6 py-6 flex items-center">
                      <div className={`p-2 rounded-xl mr-4 ${svc.bg} border border-white/10 group-hover:scale-110 transition-transform`}>
                        <svc.icon className={`w-5 h-5 ${svc.color}`} />
                      </div>
                      <span className="font-semibold text-zinc-200 tracking-wide text-[15px]">{svc.name}</span>
                    </td>
                    <td className="px-6 py-6">
                      <span
                        className={`px-4 py-1.5 rounded-full text-[11px] uppercase tracking-widest font-bold border ${
                          svc.status === "Healthy" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]" : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20 shadow-[0_0_10px_rgba(234,179,8,0.1)]"
                        }`}
                      >
                        {svc.status}
                      </span>
                    </td>
                    <td className="px-6 py-6 text-zinc-400 font-light tracking-wide">{svc.uptime}</td>
                    <td className="px-6 py-6 text-zinc-400 font-mono tracking-widest text-right">{svc.latency}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Quick Actions & Alerts */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="space-y-8"
        >
          <div className="glass-panel p-8 rounded-[2rem] border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-[40px]" />
            <h3 className="font-bold text-xl mb-6 flex items-center text-yellow-400">
              <AlertTriangle className="w-5 h-5 mr-3" /> Critical Path
            </h3>
            
            <div className="bg-yellow-500/10 border border-yellow-500/20 p-5 rounded-2xl shadow-inner">
              <p className="font-bold text-yellow-300 tracking-wide">Inference Latency Spike</p>
              <p className="text-yellow-500/80 text-[13px] mt-2 leading-relaxed font-light tracking-wide">
                 The Model Orchestrator is experiencing degraded response times (avg 850ms). LLM token generation is choking the thread pool.
              </p>
              <button className="mt-5 w-full bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-200 border border-yellow-500/30 font-bold uppercase tracking-widest text-[11px] py-3 rounded-xl transition duration-300">
                 Provision Scaling Nodes
              </button>
            </div>
          </div>

          <div className="glass-panel p-8 rounded-[2rem] border border-white/5">
            <h3 className="font-bold text-xl mb-6 flex items-center text-zinc-200">
               <RefreshCw className="w-5 h-5 mr-3 text-violet-400" /> CLI Automation
            </h3>
            <div className="space-y-4">
              <button className="w-full text-left px-5 py-4 bg-black/40 hover:bg-white/5 border border-white/5 rounded-xl transition-all duration-300 group">
                 <span className="font-semibold text-zinc-300 tracking-wider text-sm group-hover:text-violet-300">Restart Edge Gateway</span>
                 <p className="text-[11px] text-zinc-600 mt-1 uppercase tracking-widest font-mono">Downtime: ~0.5s</p>
              </button>
              
              <button className="w-full text-left px-5 py-4 bg-black/40 hover:bg-white/5 border border-white/5 rounded-xl transition-all duration-300 group">
                 <span className="font-semibold text-zinc-300 tracking-wider text-sm group-hover:text-blue-300">Purge Redis Mesh</span>
                 <p className="text-[11px] text-zinc-600 mt-1 uppercase tracking-widest font-mono">Affects 1.2M keys</p>
              </button>
              
              <button className="w-full text-left px-5 py-4 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl transition-all duration-300 group mt-6 shadow-[0_0_15px_rgba(239,68,68,0.1)]">
                 <span className="font-bold text-red-400 tracking-wider text-sm">Force Hard Rollback</span>
                 <p className="text-[11px] text-red-500/60 mt-1 uppercase tracking-widest font-mono">WARNING: State Loss</p>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
