"use client";

import { useState, useEffect } from "react";
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from "framer-motion";
import { ProductionTimeline } from "@/components/admin/ProductionTimeline";
import { SupplyChainTracking, SupplyChainStatus } from "@/types";
import { Factory, MapPin, Navigation, Package, Search, Play, Pause, RotateCcw } from "lucide-react";

// Dynamically import the map to prevent SSR window errors
const TrackingMap = dynamic(() => import('@/components/admin/TrackingMap'), { 
  ssr: false,
  loading: () => (
    <div className="h-[500px] w-full rounded-[40px] bg-gray-50 animate-pulse flex items-center justify-center">
      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-300">Initializing GPS✨</p>
    </div>
  )
});

const FACTORY_LOC = { lat: -34.6137, lng: -58.3716, name: "Luxury Production Line A" };
const STORE_LOC = { lat: -34.5837, lng: -58.4216, name: "Flagship Store - Palermo" };

const STEPS: SupplyChainStatus[] = ['PRODUCING', 'QUALITY_CHECK', 'WAREHOUSE', 'IN_TRANSIT', 'STORE_READY'];

export default function AdminTracking() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationProgress, setSimulationProgress] = useState(0); // 0 to 100
  
  const currentStepIndex = Math.floor((simulationProgress / 100) * (STEPS.length - 1));
  const currentStatus = STEPS[currentStepIndex];

  // Interpolate location for transit simulation
  const currentLat = FACTORY_LOC.lat + (STORE_LOC.lat - FACTORY_LOC.lat) * (simulationProgress / 100);
  const currentLng = FACTORY_LOC.lng + (STORE_LOC.lng - FACTORY_LOC.lng) * (simulationProgress / 100);

  const simulationData: SupplyChainTracking[] = [
    {
      id: "ELITE-DROP-001",
      productId: "drop-1",
      productName: "Elite Midnight Drop",
      status: currentStatus,
      location: {
        lat: currentLat,
        lng: currentLng,
        name: currentStatus === 'STORE_READY' ? STORE_LOC.name : 
              currentStatus === 'PRODUCING' ? FACTORY_LOC.name : "In Motion"
      },
      lastUpdate: new Date(),
      estimatedArrival: new Date(),
      history: []
    }
  ];

  useEffect(() => {
    let interval: any;
    if (isSimulating && simulationProgress < 100) {
      interval = setInterval(() => {
        setSimulationProgress(prev => Math.min(prev + 0.5, 100));
      }, 100);
    } else {
      setIsSimulating(false);
    }
    return () => clearInterval(interval);
  }, [isSimulating, simulationProgress]);

  return (
    <div className="space-y-12 pb-20">
      {/* Simulation Controls */}
      <div className="bg-black rounded-[40px] p-8 flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        
        <div className="relative z-10 space-y-2">
          <h2 className="text-2xl font-black text-white tracking-tighter uppercase italic">Mission Control</h2>
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Simulate "Elite Drop" Lifecycle</p>
        </div>

        <div className="flex items-center gap-4 relative z-10">
          <button 
            onClick={() => {
              setSimulationProgress(0);
              setIsSimulating(true);
            }}
            className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all"
          >
            <RotateCcw className="w-5 h-5 text-black" />
          </button>
          
          <button 
            onClick={() => setIsSimulating(!isSimulating)}
            className="h-14 px-8 bg-white text-black rounded-2xl flex items-center gap-3 font-black uppercase tracking-widest text-[11px] shadow-lg hover:scale-105 active:scale-95 transition-all"
          >
            {isSimulating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-black" />}
            {isSimulating ? "Pause Mission" : "Start Simulation"}
          </button>

          <div className="h-14 px-6 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl flex items-center gap-4 min-w-[120px]">
            <span className="text-white font-black italic text-lg">{Math.floor(simulationProgress)}%</span>
            <div className="flex-grow h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-white shadow-[0_0_10px_white]"
                animate={{ width: `${simulationProgress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-4">
          <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Live GPS Telemetry</h2>
          {isSimulating && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
              <span className="text-[10px] font-black text-green-500 uppercase tracking-widest italic">Signal Active</span>
            </div>
          )}
        </div>
        <TrackingMap items={simulationData} />
      </div>

      {/* Timelines Section */}
      <div className="space-y-6">
        <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-4">Batch Lifecycle Status</h2>
        <ProductionTimeline item={simulationData[0]} />
      </div>

      {/* Narrative Legend */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {STEPS.map((s, i) => (
          <div key={s} className={cn(
            "p-6 rounded-[32px] border transition-all duration-500",
            i === currentStepIndex ? "bg-white border-black shadow-xl scale-105 z-10" : "bg-gray-50 border-transparent opacity-50"
          )}>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Phase 0{i + 1}</p>
            <p className="text-sm font-black uppercase tracking-tight italic leading-tight">{s.replace('_', ' ')}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

