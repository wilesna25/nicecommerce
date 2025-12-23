"use client";

import Link from "next/link";
import { XCircle, RefreshCcw, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function FailurePage() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full text-center space-y-8"
      >
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-12 h-12 text-red-500" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-4xl font-black uppercase tracking-tighter">Payment Failed ❌</h1>
          <p className="text-gray-500">
            We couldn't process your payment. This could be due to insufficient funds or a bank restriction.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/checkout"
            className="w-full h-16 bg-black text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <RefreshCcw className="w-5 h-5" /> Try Again
          </Link>
          
          <Link
            href="/cart"
            className="w-full h-16 bg-gray-50 text-black rounded-2xl font-bold text-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-5 h-5" /> Return to Cart
          </Link>
        </div>
      </motion.div>
    </main>
  );
}

