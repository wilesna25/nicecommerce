"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Users, 
  Search, 
  Mail, 
  MessageSquare, 
  MoreVertical,
  Star,
  Loader2,
  ExternalLink
} from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, query, onSnapshot, orderBy } from "firebase/firestore";
import { UserProfile } from "@/types";
import { cn } from "@/lib/utils";

export default function AdminCustomers() {
  const [customers, setCustomers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const q = query(collection(db, "users"), orderBy("uid", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const custs = snapshot.docs.map(doc => ({
        uid: doc.id,
        ...doc.data()
      })) as UserProfile[];
      setCustomers(custs);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredCustomers = customers.filter(c => 
    c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.displayName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by name or email..."
            className="w-full h-14 bg-white rounded-[24px] pl-12 pr-6 text-sm font-bold shadow-sm border-none focus:ring-2 focus:ring-black outline-none transition-all placeholder:text-gray-300"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <button className="h-14 px-8 bg-black text-white rounded-[20px] flex items-center gap-3 shadow-lg shadow-black/10 hover:shadow-black/20 transition-all active:scale-95 flex-grow md:flex-grow-0">
            <Mail className="w-5 h-5" />
            <span className="text-[11px] font-black uppercase tracking-widest italic">Blast Campaign</span>
          </button>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Customer</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Status</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Orders</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">LTV</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto text-gray-200" />
                  </td>
                </tr>
              ) : filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <p className="text-gray-400 font-bold italic tracking-tighter uppercase">No customers found</p>
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((c) => (
                  <tr key={c.uid} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center font-black uppercase tracking-widest italic shadow-sm group-hover:scale-105 transition-transform">
                          {c.displayName?.charAt(0) || c.email.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-black uppercase tracking-tight">{c.displayName || "No Name Set"}</p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest italic">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                        <span className="text-[10px] font-black uppercase tracking-widest italic text-gray-600">Active</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm font-black italic tracking-tighter">
                      {Math.floor(Math.random() * 10) + 1}
                    </td>
                    <td className="px-8 py-6 text-sm font-black italic tracking-tighter">
                      ${(Math.random() * 1000 + 100).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <button className="w-10 h-10 bg-gray-50 text-gray-400 hover:text-black hover:bg-white border border-gray-50 hover:border-black rounded-xl flex items-center justify-center transition-all active:scale-90">
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        <button className="w-10 h-10 bg-gray-50 text-gray-400 hover:text-black hover:bg-white border border-gray-50 hover:border-black rounded-xl flex items-center justify-center transition-all active:scale-90">
                          <Star className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

