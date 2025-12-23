"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, ShoppingBag, User, LayoutDashboard } from "lucide-react";
import { useCartStore } from "@/stores/useCartStore";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";

export function BottomNav() {
  const pathname = usePathname();
  const { getTotalItems, setCartDrawerOpen } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    const unsubscribe = onAuthStateChanged(auth, (currUser) => {
      setUser(currUser);
    });
    return () => unsubscribe();
  }, []);

  const navItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Search, label: "Search", href: "/search" },
    { icon: ShoppingBag, label: "Bag", href: "/cart" },
    { 
      icon: user ? LayoutDashboard : User, 
      label: user ? "Admin" : "Login", 
      href: user ? "/admin" : "/login" 
    },
  ];

  const totalItems = mounted ? getTotalItems() : 0;

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md">
      <div className="bg-black/90 backdrop-blur-2xl rounded-[32px] px-8 py-4 shadow-2xl shadow-black/20 border border-white/10 flex justify-between items-center">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          if (item.href === "/cart") {
            return (
              <button
                key={item.href}
                onClick={() => setCartDrawerOpen(true)}
                className={cn(
                  "relative flex flex-col items-center gap-1 transition-all active:scale-90",
                  isActive ? "text-white" : "text-gray-500 hover:text-gray-300"
                )}
              >
                <Icon className={cn("w-5 h-5 transition-transform", isActive && "scale-110")} />
                <span className="text-[9px] font-black uppercase tracking-widest">{item.label}</span>
                {mounted && totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-white text-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-black border border-black shadow-sm animate-in zoom-in">
                    {totalItems}
                  </span>
                )}
              </button>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center gap-1 transition-all active:scale-90",
                isActive ? "text-white" : "text-gray-500 hover:text-gray-300"
              )}
            >
              <Icon className={cn("w-5 h-5 transition-transform", isActive && "scale-110")} />
              <span className="text-[9px] font-black uppercase tracking-widest">{item.label}</span>
              {isActive && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute -bottom-1 w-1 h-1 bg-white rounded-full"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
