"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, MapPin, CreditCard, CheckCircle2, Loader2 } from "lucide-react";
import { useCartStore } from "@/stores/useCartStore";
import { CheckoutStepper } from "@/components/checkout/CheckoutStepper";
import { motion, AnimatePresence } from "framer-motion";
import { db, auth } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [preferenceId, setPreferenceId] = useState<string | null>(null);
  
  const { items, getTotalPrice, clearCart } = useCartStore();
  const totalPrice = getTotalPrice();

  const [address, setAddress] = useState({
    street: "",
    city: "",
    zipCode: "",
  });

  const handleShipmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Create Order in Firestore
      const orderData = {
        userId: auth.currentUser?.uid || "guest",
        items,
        total: totalPrice,
        status: "pending",
        shippingAddress: address,
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, "orders"), orderData);
      setOrderId(docRef.id);

      // 2. Call Cloud Function to create MP Preference
      const functions = getFunctions();
      const createPreference = httpsCallable(functions, "createPreference");
      const result = await createPreference({
        items,
        orderId: docRef.id,
        baseUrl: window.location.origin,
      });

      const { preferenceId } = result.data as { preferenceId: string };
      setPreferenceId(preferenceId);
      
      setStep(2);
    } catch (error) {
      console.error("Checkout Error:", error);
      alert("Failed to initialize checkout. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FDFDFD] pb-12 overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-2xl px-6 py-5 flex items-center border-b border-gray-100/50">
        <Link href="/cart" className="p-2 -ml-2 hover:bg-gray-50 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </Link>
        <h1 className="flex-grow text-center font-black text-xl tracking-tighter uppercase italic mr-6">Secure Checkout</h1>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-10 space-y-10">
        <CheckoutStepper currentStep={step} />

        <div className="overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-10"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white rounded-full scale-90 -ml-1">
                    <MapPin className="w-3 h-3" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-white">Shipping</span>
                  </div>
                  <h2 className="text-4xl font-black uppercase tracking-tighter italic">Where should we <br /> send your drop?</h2>
                </div>
                
                <form onSubmit={handleShipmentSubmit} className="space-y-6">
                  <div className="space-y-6 bg-white rounded-[40px] p-8 shadow-sm border border-gray-100/50">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Street Address</label>
                      <input
                        required
                        type="text"
                        placeholder="Av. Santa Fe 1234"
                        className="w-full h-16 bg-gray-50 border-none rounded-[24px] px-6 text-sm font-bold focus:ring-2 focus:ring-black outline-none transition-all placeholder:text-gray-300"
                        value={address.street}
                        onChange={(e) => setAddress({ ...address, street: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">City</label>
                        <input
                          required
                          type="text"
                          placeholder="CABA"
                          className="w-full h-16 bg-gray-50 border-none rounded-[24px] px-6 text-sm font-bold focus:ring-2 focus:ring-black outline-none transition-all placeholder:text-gray-300"
                          value={address.city}
                          onChange={(e) => setAddress({ ...address, city: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">ZIP Code</label>
                        <input
                          required
                          type="text"
                          placeholder="1425"
                          className="w-full h-16 bg-gray-50 border-none rounded-[24px] px-6 text-sm font-bold focus:ring-2 focus:ring-black outline-none transition-all placeholder:text-gray-300"
                          value={address.zipCode}
                          onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-20 bg-black text-white rounded-[30px] font-black text-xl uppercase tracking-tight flex items-center justify-center gap-3 disabled:bg-gray-200 transition-all active:scale-[0.98] shadow-xl shadow-black/10"
                  >
                    {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : (
                      <>
                        Continue to Payment <ArrowRight className="w-6 h-6" />
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            )}

            {step === 2 && preferenceId && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-10"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white rounded-full scale-90 -ml-1">
                    <CreditCard className="w-3 h-3" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-white">Payment</span>
                  </div>
                  <h2 className="text-4xl font-black uppercase tracking-tighter italic">Finalize <br /> Your Purchase</h2>
                </div>

                <div className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100/50 space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Total to pay</span>
                    <span className="text-4xl font-black tracking-tighter italic">${totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="h-px bg-gray-50 w-full" />
                  <p className="text-xs text-gray-400 leading-relaxed font-medium">
                    You will be redirected to Mercado Pago to complete your purchase securely.
                  </p>
                </div>

                <div className="space-y-4">
                  <a
                    href={`https://www.mercadopago.com.ar/checkout/v1/redirect?pref_id=${preferenceId}`}
                    className="w-full h-20 bg-[#009EE3] text-white rounded-[30px] font-black text-xl uppercase tracking-tight flex items-center justify-center gap-3 active:scale-[0.98] transition-all shadow-xl shadow-[#009EE3]/20"
                  >
                    Pay with Mercado Pago
                  </a>
                  
                  <button 
                    onClick={() => setStep(1)}
                    className="w-full text-center text-gray-400 font-black text-xs uppercase tracking-[0.2em] py-4"
                  >
                    Edit Shipping Details
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}

