"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Truck, Factory, Package, Store, Timer } from "lucide-react";
import { SupplyChainStatus, SupplyChainTracking } from "@/types";
import { cn } from "@/lib/utils";

const STEPS: { status: SupplyChainStatus; label: string; icon: any }[] = [
  { status: 'PRODUCING', label: 'Production', icon: Factory },
  { status: 'QUALITY_CHECK', label: 'QC', icon: CheckCircle2 },
  { status: 'WAREHOUSE', label: 'Storage', icon: Package },
  { status: 'IN_TRANSIT', label: 'Transit', icon: Truck },
  { status: 'STORE_READY', label: 'Store', icon: Store },
];

interface ProductionTimelineProps {
  item: SupplyChainTracking;
}

export function ProductionTimeline({ item }: ProductionTimelineProps) {
  const currentStepIndex = STEPS.findIndex(s => s.status === item.status);

  return (
    <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100/50 space-y-8">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h3 className="text-xl font-black uppercase tracking-tighter italic">{item.productName}</h3>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest italic">Batch ID: {item.id}</p>
        </div>
        <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-2xl">
          <Timer className="w-4 h-4 text-black" />
          <span className="text-[10px] font-black uppercase tracking-widest italic">ETA: Tomorrow</span>
        </div>
      </div>

      <div className="relative flex justify-between">
        {/* Progress Line */}
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-100 -translate-y-1/2 z-0" />
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${(currentStepIndex / (STEPS.length - 1)) * 100}%` }}
          className="absolute top-1/2 left-0 h-[2px] bg-black -translate-y-1/2 z-0"
        />

        {STEPS.map((step, idx) => {
          const isCompleted = idx <= currentStepIndex;
          const isCurrent = idx === currentStepIndex;
          const StepIcon = step.icon;

          return (
            <div key={step.status} className="relative z-10 flex flex-col items-center gap-3">
              <motion.div 
                animate={isCurrent ? { scale: [1, 1.2, 1] } : {}}
                transition={{ repeat: Infinity, duration: 2 }}
                className={cn(
                  "w-12 h-12 rounded-[18px] flex items-center justify-center transition-all duration-500",
                  isCompleted ? "bg-black text-white shadow-xl" : "bg-white text-gray-300 border-2 border-gray-100"
                )}
              >
                <StepIcon className="w-5 h-5" />
              </motion.div>
              <div className="text-center">
                <p className={cn(
                  "text-[9px] font-black uppercase tracking-widest transition-colors",
                  isCompleted ? "text-black" : "text-gray-300"
                )}>
                  {step.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

