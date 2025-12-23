"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  BarChart3, 
  Settings,
  LogOut,
  ChevronRight,
  Navigation
} from "lucide-react";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { motion } from "framer-motion";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/admin" },
  { icon: Package, label: "Products", href: "/admin/products" },
  { icon: ShoppingBag, label: "Orders", href: "/admin/orders" },
  { icon: Navigation, label: "Supply Chain", href: "/admin/tracking" },
  { icon: BarChart3, label: "Analytics", href: "/admin/analytics" },
  { icon: Users, label: "Customers", href: "/admin/customers" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  const handleLogout = async () => {
    await signOut(auth);
    window.location.href = "/";
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-black text-white p-8 flex flex-col z-[100]">
      {/* Logo */}
      <div className="mb-12">
        <h1 className="text-2xl font-black tracking-tighter uppercase italic text-white">
          Nice<span className="text-gray-500">Admin</span>
        </h1>
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em] mt-1">Control Center</p>
      </div>

      {/* Navigation */}
      <nav className="flex-grow space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center justify-between px-4 py-4 rounded-2xl transition-all duration-300",
                isActive 
                  ? "bg-white text-black" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className={cn("w-5 h-5", isActive ? "text-black" : "text-gray-400 group-hover:text-white")} />
                <span className="text-sm font-bold tracking-tight uppercase tracking-widest text-[11px]">{item.label}</span>
              </div>
              {isActive && (
                <motion.div layoutId="sidebar-active" className="w-1 h-4 bg-black rounded-full absolute left-0" />
              )}
              <ChevronRight className={cn("w-4 h-4 opacity-0 transition-all", isActive ? "opacity-100" : "group-hover:opacity-50")} />
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="pt-8 border-t border-white/10 space-y-4">
        <button className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white w-full transition-colors group">
          <Settings className="w-5 h-5 group-hover:rotate-45 transition-transform" />
          <span className="text-[11px] font-bold uppercase tracking-widest">Settings</span>
        </button>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 w-full transition-colors group"
        >
          <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[11px] font-bold uppercase tracking-widest">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

