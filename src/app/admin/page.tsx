"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, ShoppingBag, DollarSign, Package, ArrowUpRight, ArrowDownRight } from "lucide-react";
import Link from 'next/link';
import { cn } from "@/lib/utils";
import dynamic from 'next/dynamic';

const TrackingMap = dynamic(() => import('@/components/admin/TrackingMap'), { 
  ssr: false,
  loading: () => <div className="h-full w-full bg-gray-50 animate-pulse rounded-[40px]" />
});

export default function AdminDashboard() {
  return (
    <div className="space-y-12">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard label="Total Revenue" value="$45,280" trend={12.5} icon={DollarSign} delay={0.1} />
        <StatCard label="Active Orders" value="128" trend={-2.4} icon={ShoppingBag} delay={0.2} />
        <StatCard label="Total Customers" value="2,450" trend={18.1} icon={Users} delay={0.3} />
        <StatCard label="In Stock Items" value="1,840" trend={5.2} icon={Package} delay={0.4} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders (Simulated) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-white rounded-[48px] p-10 shadow-sm border border-gray-100/50"
        >
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-black uppercase tracking-tighter italic">Recent Activity</h3>
            <button className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-black transition-colors">View All Orders</button>
          </div>
          
          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 rounded-2xl px-4 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center overflow-hidden">
                    <img src={`https://images.unsplash.com/photo-${1500000000000 + i}?q=80&w=100&auto=format&fit=crop`} alt="Product" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-black uppercase tracking-tight">Order #ORD-{1000 + i}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">2 items • 10:4{i} AM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black tracking-tighter italic">$125.00</p>
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] px-2 py-0.5 bg-yellow-50 text-yellow-600 rounded-full">Processing</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* GPS Map Preview */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-[48px] p-8 shadow-sm border border-gray-100/50 flex flex-col space-y-6"
        >
          <div className="flex justify-between items-center px-2">
            <h3 className="text-xl font-black uppercase tracking-tighter italic">Live GPS</h3>
            <Link href="/admin/tracking" className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-black">Tracking Hub</Link>
          </div>
          <div className="h-64 rounded-[32px] overflow-hidden border border-gray-100">
            <TrackingMap items={[{
              id: "TRK-001",
              productId: "1",
              productName: "Preview",
              status: "IN_TRANSIT",
              location: { lat: -34.5837, lng: -58.4216, name: "Logistics Hub" },
              lastUpdate: new Date(),
              estimatedArrival: new Date(),
              history: []
            }]} />
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <p className="text-[9px] font-black uppercase tracking-widest text-gray-500">3 Shipments currently in motion</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

