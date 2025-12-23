"use client";

import { cn } from "@/lib/utils";

const steps = [
  { id: 1, name: "Ship" },
  { id: 2, name: "Payment" },
  { id: 3, name: "Summary" },
];

interface CheckoutStepperProps {
  currentStep: number;
}

export function CheckoutStepper({ currentStep }: CheckoutStepperProps) {
  return (
    <div className="w-full px-4 py-8">
      <div className="flex items-center justify-between max-w-sm mx-auto relative">
        {/* Progress Line */}
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-100 -translate-y-1/2 z-0" />
        <div 
          className="absolute top-1/2 left-0 h-0.5 bg-black -translate-y-1/2 z-0 transition-all duration-500"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step) => {
          const isActive = step.id <= currentStep;
          const isCurrent = step.id === currentStep;

          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-300",
                  isActive ? "bg-black text-white" : "bg-white border-2 border-gray-100 text-gray-400"
                )}
              >
                {step.id}
              </div>
              <span
                className={cn(
                  "text-[10px] uppercase tracking-widest font-bold transition-colors duration-300",
                  isActive ? "text-black" : "text-gray-400"
                )}
              >
                {step.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

