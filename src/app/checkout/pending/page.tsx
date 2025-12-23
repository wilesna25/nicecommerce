"use client";

import Link from "next/link";
import { Clock, MessageCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function PendingPage() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full text-center space-y-8"
      >
        <div className="w-24 h-24 bg-yellow-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Clock className="w-12 h-12 text-yellow-600 animate-pulse" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-4xl font-black uppercase tracking-tighter">Payment Pending ⏳</h1>
          <p className="text-gray-500">
            Mercado Pago is processing your payment. This usually takes a few minutes but can take up to 48 hours.
          </p>
        </div>

        <div className="bg-gray-50 p-6 rounded-[32px] text-left">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Important Note</p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Your items are reserved for you. We will notify you via email as soon as the payment is confirmed.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/"
            className="w-full h-16 bg-black text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            Go to Home <ArrowRight className="w-5 h-5" />
          </Link>
          
          <button
            className="w-full h-16 border-2 border-black text-black rounded-2xl font-bold text-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <MessageCircle className="w-5 h-5" /> Chat with Support
          </button>
        </div>
      </motion.div>
    </main>
  );
}

