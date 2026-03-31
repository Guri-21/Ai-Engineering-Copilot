"use client";

import { Activity, ServerCrash, Cpu, FileText } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { label: "Active Deployments", value: "34", icon: Activity, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  { label: "Recent Logs Analyzed", value: "1,204", icon: FileText, color: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20" },
  { label: "Anomalies Caught", value: "2", icon: ServerCrash, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20" },
  { label: "System Load", value: "45%", icon: Cpu, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
];

export default function DashboardPage() {
  return (
    <div className="p-10 space-y-10 relative">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h2 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-zinc-500">
          Pulse Overview
        </h2>
        <p className="text-zinc-500 mt-2 text-lg">Real-time observability and AI Copilot metrics.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            key={stat.label} 
            className={`glass-panel p-6 rounded-2xl border ${stat.border} hover:bg-white/[0.03] transition duration-300 group`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-400 mb-1">{stat.label}</p>
                <h3 className="text-4xl font-bold tracking-tight text-white">{stat.value}</h3>
              </div>
              <div className={`p-4 rounded-full ${stat.bg} shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                <stat.icon className={`w-7 h-7 ${stat.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="glass-panel p-8 rounded-3xl"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-300 to-indigo-300">
              Copilot Activity
            </h3>
            <span className="text-xs uppercase tracking-wider text-violet-400 bg-violet-500/10 px-3 py-1 rounded-full font-semibold border border-violet-500/20">Live</span>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start space-x-4 p-4 hover:bg-white/[0.04] rounded-2xl transition duration-300 border border-transparent hover:border-white/5">
                <div className="bg-gradient-to-br from-violet-500/20 to-blue-500/20 p-3 rounded-xl border border-violet-500/20 shadow-inner">
                  <Activity className="w-5 h-5 text-violet-300" />
                </div>
                <div>
                  <p className="font-semibold text-zinc-200">System Design: Serverless Architecture</p>
                  <p className="text-zinc-500 text-sm mt-1">{i * 12} mins ago • <span className="text-emerald-400">Success</span></p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="glass-panel p-8 rounded-3xl"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-300 to-orange-300">
              DevOps Alerts
            </h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-start space-x-4 p-5 bg-red-500/5 border border-red-500/20 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
              <div className="bg-red-500/20 p-3 rounded-xl">
                <ServerCrash className="w-5 h-5 text-red-400" />
              </div>
              <div>
                 <p className="font-semibold text-red-100">Database Connection Timeout</p>
                 <p className="text-red-400/80 text-sm mt-1">Found in prod logs • 10 mins ago</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-5 bg-yellow-500/5 border border-yellow-500/20 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-yellow-500" />
              <div className="bg-yellow-500/20 p-3 rounded-xl">
                <Cpu className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                 <p className="font-semibold text-yellow-100">Memory Pressure Warning</p>
                 <p className="text-yellow-400/80 text-sm mt-1">AI-Service Pod • 45 mins ago</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
