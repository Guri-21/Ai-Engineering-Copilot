"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare, LayoutDashboard, FileText, Settings, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const routes = [
  { label: "Overview", icon: LayoutDashboard, href: "/", color: "text-blue-400" },
  { label: "System Design", icon: MessageSquare, href: "/chat", color: "text-violet-400" },
  { label: "Log Analyzer", icon: FileText, href: "/logs", color: "text-pink-400" },
  { label: "Observation", icon: Activity, href: "/admin", color: "text-emerald-400" },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-[#0a0a0c]/80 backdrop-blur-3xl border-r border-white/5 w-[280px] z-50 transition-all shadow-2xl">
      <div className="px-5 py-6 flex-1 relative">
        <Link href="/" className="flex items-center pl-2 mb-10 group cursor-pointer">
          <div className="relative w-10 h-10 mr-4 bg-gradient-to-tr from-violet-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-transform duration-300">
            <Activity className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">
              Copilot AI
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold mt-0.5">
              Engineering Hub
            </p>
          </div>
        </Link>
        
        <div className="space-y-2">
          {routes.map((route) => {
            const isActive = pathname === route.href;
            return (
              <Link href={route.href} key={route.href} className="block relative group">
                {isActive && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute inset-0 bg-white/10 rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div
                  className={cn(
                    "relative flex items-center p-3.5 w-full rounded-xl transition duration-300 ease-in-out",
                    isActive ? "text-white glow-text" : "text-zinc-400 hover:text-zinc-200"
                  )}
                >
                  <route.icon className={cn("h-5 w-5 mr-3 z-10", isActive ? route.color : "")} />
                  <span className="text-[15px] font-medium z-10 tracking-wide">{route.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
      
      <div className="p-5 border-t border-white/5">
        <div className="flex items-center p-3 rounded-xl hover:bg-white/5 cursor-pointer transition text-zinc-400 hover:text-white">
          <Settings className="h-5 w-5 mr-3" />
          <span className="text-[15px] font-medium tracking-wide">Settings</span>
        </div>
      </div>
    </div>
  );
};
