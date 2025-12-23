"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  Eye, 
  CheckCircle2, 
  Clock, 
  XCircle,
  MoreHorizontal,
  Loader2,
  Calendar
} from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, query, onSnapshot, orderBy, updateDoc, doc } from "firebase/firestore";
import { Order } from "@/types";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  useEffect(() => {
    const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ords = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Order[];
      setOrders(ords);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const updateOrderStatus = async (id: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, "orders", id), {
        status: newStatus,
        updatedAt: new Date()
      });
    } catch (err) {
      console.error("Update status error:", err);
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-50 text-green-600 border-green-100";
      case "pending":
        return "bg-yellow-50 text-yellow-600 border-yellow-100";
      case "shipped":
        return "bg-blue-50 text-blue-600 border-blue-100";
      case "delivered":
        return "bg-purple-50 text-purple-600 border-purple-100";
      case "cancelled":
        return "bg-red-50 text-red-600 border-red-100";
      default:
        return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         o.userId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === "all" || o.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by Order ID or User ID..."
            className="w-full h-14 bg-white rounded-[24px] pl-12 pr-6 text-sm font-bold shadow-sm border-none focus:ring-2 focus:ring-black outline-none transition-all placeholder:text-gray-300"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="flex bg-white rounded-2xl p-1 shadow-sm border border-gray-100/50">
            {["all", "paid", "pending", "cancelled"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={cn(
                  "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all italic",
                  filterStatus === status ? "bg-black text-white" : "text-gray-400 hover:text-black"
                )}
              >
                {status}
              </button>
            ))}
          </div>
          <button className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors">
            <Calendar className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Order Details</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Date</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Status</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Total</th>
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
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <p className="text-gray-400 font-bold italic tracking-tighter uppercase">No orders found</p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                          <ShoppingBag className="w-5 h-5 text-gray-400" />
                        </div>
                        <div>
                          <p className="text-sm font-black uppercase tracking-tight">#{o.id.slice(-8).toUpperCase()}</p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest italic">User: {o.userId.slice(0, 8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-sm font-bold text-gray-900">
                        {o.createdAt?.seconds ? format(new Date(o.createdAt.seconds * 1000), 'MMM dd, yyyy') : '...'}
                      </p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest italic">
                        {o.createdAt?.seconds ? format(new Date(o.createdAt.seconds * 1000), 'HH:mm') : ''}
                      </p>
                    </td>
                    <td className="px-8 py-6">
                      <div className={cn(
                        "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border italic shadow-sm",
                        getStatusStyle(o.status)
                      )}>
                        {o.status === 'paid' && <CheckCircle2 className="w-3 h-3" />}
                        {o.status === 'pending' && <Clock className="w-3 h-3 animate-pulse" />}
                        {o.status === 'cancelled' && <XCircle className="w-3 h-3" />}
                        {o.status}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm font-black italic tracking-tighter">
                      ${o.total.toLocaleString()}
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <button className="w-10 h-10 bg-gray-50 text-gray-400 hover:text-black hover:bg-white border border-gray-50 hover:border-black rounded-xl flex items-center justify-center transition-all active:scale-90">
                          <Eye className="w-4 h-4" />
                        </button>
                        <select 
                          className="bg-gray-100 border-none rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-widest italic outline-none focus:ring-1 focus:ring-black transition-all"
                          value={o.status}
                          onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        >
                          <option value="pending">Pending</option>
                          <option value="paid">Paid</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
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

