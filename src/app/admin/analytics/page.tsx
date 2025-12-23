"use client";

import { motion } from "framer-motion";
import { 
  BarChart, 
  LineChart, 
  PieChart, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  Target, 
  Zap, 
  Activity 
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminAnalytics() {
  return (
    <div className="space-y-12 pb-20">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Deep Analysis</h2>
          <h1 className="text-4xl font-black uppercase tracking-tighter italic">Sales Intelligence</h1>
        </div>
        <div className="flex bg-white rounded-2xl p-1 shadow-sm border border-gray-100/50">
          {["24h", "7d", "30d", "1y"].map((t) => (
            <button key={t} className={cn(
              "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all italic",
              t === "7d" ? "bg-black text-white" : "text-gray-400 hover:text-black"
            )}>{t}</button>
          ))}
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 bg-black text-white rounded-[48px] p-12 shadow-2xl shadow-black/20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 blur-3xl" />
          <div className="relative z-10 flex flex-col justify-between h-full">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full">
                <Target className="w-3 h-3 text-green-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white">Target Reached</span>
              </div>
              <h3 className="text-6xl font-black tracking-tighter italic uppercase leading-none">
                $142,580.00
              </h3>
              <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">Total Volume This Period</p>
            </div>
            
            <div className="mt-12 flex items-end gap-4 h-48">
              {[20, 45, 30, 85, 40, 60, 95, 50, 70, 40, 80, 55, 90, 65].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="flex-grow bg-white/10 rounded-t-xl hover:bg-white/40 transition-all cursor-pointer group relative"
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    ${h}k
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100/50"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-500" />
              </div>
              <span className="text-xs font-black text-green-500 italic">+24%</span>
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Conversion Rate</p>
            <p className="text-3xl font-black tracking-tighter italic">3.82%</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100/50"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-blue-500" />
              </div>
              <span className="text-xs font-black text-blue-500 italic">+12%</span>
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Average Order Value</p>
            <p className="text-3xl font-black tracking-tighter italic">$184.20</p>
          </motion.div>
        </div>
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-[48px] p-10 shadow-sm border border-gray-100/50"
        >
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black uppercase tracking-tighter italic">Top Categories</h3>
            <BarChart className="w-5 h-5 text-gray-300" />
          </div>
          <div className="space-y-6">
            {[
              { label: "Outerwear", value: 45, color: "bg-black" },
              { label: "Denim", value: 30, color: "bg-gray-400" },
              { label: "Accessories", value: 15, color: "bg-gray-200" },
              { label: "Other", value: 10, color: "bg-gray-100" },
            ].map((c) => (
              <div key={c.label} className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                  <span>{c.label}</span>
                  <span>{c.value}%</span>
                </div>
                <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${c.value}%` }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className={cn("h-full rounded-full", c.color)}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-[48px] p-10 shadow-sm border border-gray-100/50 flex flex-col justify-between"
        >
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black uppercase tracking-tighter italic">Traffic Sources</h3>
            <Activity className="w-5 h-5 text-gray-300" />
          </div>
          <div className="flex items-center justify-around py-4">
            <div className="text-center">
              <div className="text-4xl font-black italic tracking-tighter mb-1">62%</div>
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Direct</div>
            </div>
            <div className="w-px h-12 bg-gray-100" />
            <div className="text-center">
              <div className="text-4xl font-black italic tracking-tighter mb-1">28%</div>
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Social</div>
            </div>
            <div className="w-px h-12 bg-gray-100" />
            <div className="text-center">
              <div className="text-4xl font-black italic tracking-tighter mb-1">10%</div>
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email</div>
            </div>
          </div>
          <div className="mt-8 bg-gray-50 rounded-3xl p-6">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-2 leading-relaxed text-center">
              ✨ Customer retention has increased by 15% this month due to personalized AI recommendations.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

