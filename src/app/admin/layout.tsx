"use client";

import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Simplified admin check for demo: you would normally check a 'role' field in Firestore
        // or use Firebase Custom Claims.
        // For now, let's assume all logged-in users are admins in this dev environment
        // or check for a specific email.
        setIsAdmin(true);
        setLoading(false);
      } else {
        router.push("/");
      }
    });

    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-black gap-4">
        <Loader2 className="w-12 h-12 text-white animate-spin" />
        <p className="text-white font-black uppercase tracking-[0.3em] text-[10px]">Verifying Authority</p>
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="flex bg-[#F8F8F8] min-h-screen">
      <AdminSidebar />
      <main className="flex-grow ml-72 p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Internal System</h2>
            <h1 className="text-4xl font-black uppercase tracking-tighter italic">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-black uppercase tracking-tight leading-none">{auth.currentUser?.displayName || "Administrator"}</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Super Admin</p>
            </div>
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center overflow-hidden border-2 border-white shadow-xl">
              {auth.currentUser?.photoURL ? (
                <img src={auth.currentUser.photoURL} alt="Admin" className="w-full h-full object-cover" />
              ) : (
                <span className="text-white font-black uppercase tracking-widest text-xs">AD</span>
              )}
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}

