"use client";

import { useChat } from "ai/react";
import { Send, Bot, User, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { color, motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";

export default function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, error } = useChat({
    initialMessages: [
      {
        id: "1",
        role: "assistant",
        content: "Hello! I am your AI Engineering Copilot. How can I assist with your system design today?\n\nYou can ask me to design architectures like a distributed cache, event streaming pipeline, or high-availability database cluster.",
      },
    ],
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div className="flex flex-col h-full bg-[#09090b] relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="px-8 py-6 border-b border-white/5 bg-[#09090b]/80 backdrop-blur-xl z-10 flex-shrink-0">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center space-x-4">
          <div className="p-3 bg-gradient-to-tr from-violet-600/80 to-blue-600/80 rounded-2xl shadow-[0_0_20px_rgba(124,58,237,0.3)]">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">System Architect</h2>
            <p className="text-zinc-400 text-sm mt-0.5 tracking-wide">Interactive design assistant using GPT-4o</p>
          </div>
        </motion.div>
      </div>

      {/* Chat Area */}
      <div ref={scrollRef} className="flex-1 p-8 overflow-y-auto z-10 space-y-8 scroll-smooth">
        <div className="max-w-4xl mx-auto space-y-8">
          <AnimatePresence>
            {error && (
               <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex w-full justify-center">
                 <div className="bg-red-500/10 border border-red-500/20 text-red-200 p-4 rounded-2xl flex items-center space-x-3 text-sm">
                   <AlertCircle className="w-5 h-5 text-red-400" />
                   <span>An error occurred speaking to the AI. Ensure your API Key is valid.</span>
                 </div>
               </motion.div>
            )}

            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex w-full ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`flex max-w-[85%] space-x-4 p-5 rounded-3xl ${
                    message.role === "user"
                      ? "bg-violet-600/90 text-white flex-row-reverse space-x-reverse shadow-[0_10px_40px_rgba(124,58,237,0.2)] border border-violet-500/50"
                      : "glass-panel text-zinc-200 border border-white/10 shadow-xl"
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center -mt-1 shadow-inner ${
                      message.role === "user" ? "bg-white/20" : "bg-gradient-to-br from-violet-600/30 to-blue-600/30 border border-white/10"
                    }`}
                  >
                    {message.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5 text-violet-300" />}
                  </div>
                  <div className="leading-relaxed whitespace-pre-wrap text-[15px] flex-1 pt-1 tracking-wide font-light">
                    {message.content}
                  </div>
                </div>
              </motion.div>
            ))}

            {isLoading && messages[messages.length - 1]?.role === 'user' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex w-full justify-start">
                <div className="glass-panel border border-white/10 text-zinc-300 p-5 rounded-3xl flex items-center space-x-4 shadow-xl">
                  <div className="w-10 h-10 bg-gradient-to-br from-violet-600/30 to-blue-600/30 border border-white/10 rounded-2xl flex items-center justify-center">
                    <Loader2 className="w-5 h-5 animate-spin text-violet-400" />
                  </div>
                  <div className="flex items-center space-x-3 text-[15px] font-medium tracking-wide">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-indigo-400 animate-pulse">Architecting response...</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Input Area */}
      <div className="px-8 pb-8 pt-4 bg-gradient-to-t from-[#09090b] via-[#09090b]/80 to-transparent z-10 w-full flex-shrink-0">
        <form
          onSubmit={handleSubmit}
          className="max-w-4xl mx-auto flex items-end glass p-2 rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.5)] focus-within:ring-2 ring-violet-500/40 focus-within:border-violet-500/50 transition-all border border-white/10"
        >
          <textarea
            className="flex-1 bg-transparent border-none outline-none text-[15px] text-zinc-200 disabled:opacity-50 resize-none min-h-[56px] py-4 pl-6 pr-4 tracking-wide font-light max-h-[200px]"
            placeholder="Ask about microservices, databases, load balancing..."
            value={input}
            onChange={handleInputChange}
            disabled={isLoading}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e as any);
              }
            }}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="m-2 p-4 bg-gradient-to-br from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:grayscale shadow-[0_0_15px_rgba(124,58,237,0.3)] shadow-inner transform active:scale-95"
          >
            <Send className="w-5 h-5 -ml-0.5 mt-0.5" />
          </button>
        </form>
        <p className="text-center text-xs text-zinc-600 mt-4 tracking-widest uppercase">Answers are AI-generated and may require verification.</p>
      </div>
    </div>
  );
}
