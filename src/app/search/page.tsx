"use client";

import { useState, useMemo } from "react";
import { Search as SearchIcon, X, SlidersHorizontal, ArrowLeft } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { BottomNav } from "@/components/layout/BottomNav";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Product } from "@/types";

// Mock data (Consistent with Home page)
const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Classic Boxy Tee",
    description: "Premium cotton heavyweight tee with a boxy fit.",
    price: 45,
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop"],
    category: "T-Shirts",
    sizes: { S: 10, M: 5, L: 0, XL: 2 },
    material: "100% Organic Heavyweight Cotton",
    occasions_of_use: ["Casual Streetwear", "Office Casual", "Minimalist Layering"],
    size_guide: { S: "90cm chest", M: "100cm chest", L: "110cm chest", XL: "120cm chest" },
    createdAt: new Date(),
  },
  {
    id: "2",
    name: "Wide Leg Denim",
    description: "Vintage wash wide leg denim jeans.",
    price: 120,
    images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop"],
    category: "Pants",
    sizes: { "30": 4, "32": 8, "34": 3 },
    material: "14oz Japanese Selvedge Denim",
    occasions_of_use: ["Evening Out", "Art Gallery Visit", "Weekend Brunch"],
    size_guide: { "30": "76cm waist", "32": "81cm waist", "34": "86cm waist" },
    createdAt: new Date(),
  },
  {
    id: "3",
    name: "Minimalist Hoodie",
    description: "Soft fleece hoodie with a clean aesthetic.",
    price: 85,
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop"],
    category: "Outerwear",
    sizes: { S: 2, M: 12, L: 15, XL: 8 },
    material: "Heavyweight French Terry Fleece",
    occasions_of_use: ["Lounge Wear", "Travel", "Outdoor Exercise"],
    size_guide: { S: "Relaxed fit", M: "Oversized fit", L: "Standard fit" },
    createdAt: new Date(),
  },
  {
    id: "4",
    name: "Canvas Tote Bag",
    description: "Durable canvas tote for daily essentials.",
    price: 30,
    images: ["https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1000&auto=format&fit=crop"],
    category: "Accessories",
    sizes: { OS: 50 },
    material: "12oz Recycled Cotton Canvas",
    occasions_of_use: ["Grocery Shopping", "Beach Day", "Everyday Carry"],
    size_guide: { OS: "40cm x 35cm x 10cm" },
    createdAt: new Date(),
  },
];

const POPULAR_SEARCHES = ["Denim", "T-Shirts", "Minimalist", "Black", "Summer"];

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];
    return MOCK_PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <main className="min-h-screen bg-[#FDFDFD] pb-32">
      {/* Search Header */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-2xl border-b border-gray-100/50 px-6 py-4">
        <div className="flex items-center gap-4 max-w-2xl mx-auto">
          <Link href="/" className="p-2 -ml-2 hover:bg-gray-50 rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="relative flex-grow">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              autoFocus
              placeholder="Search for items, brands..."
              className="w-full h-12 bg-gray-50 rounded-[20px] pl-11 pr-11 text-sm font-bold focus:ring-2 focus:ring-black outline-none transition-all placeholder:text-gray-300"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button 
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 bg-gray-200 rounded-full active:scale-90 transition-transform"
              >
                <X className="w-3 h-3 text-gray-500" />
              </button>
            )}
          </div>
          <button className="p-3 bg-black text-white rounded-[18px] shadow-lg shadow-black/10 active:scale-90 transition-transform">
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 pt-10">
        <AnimatePresence mode="wait">
          {!query ? (
            <motion.div
              key="popular"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Popular Searches</h2>
                <div className="flex flex-wrap gap-3">
                  {POPULAR_SEARCHES.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-5 py-3 bg-white border border-gray-100 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:border-black transition-all"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-10">
                <div className="relative h-64 bg-gray-100 rounded-[40px] overflow-hidden p-8 flex flex-col justify-end">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-black/5 rounded-full -mr-32 -mt-32 blur-3xl" />
                  <h3 className="text-2xl font-black tracking-tighter uppercase italic leading-none mb-2">
                    Finding your <br /> Perfect fit? ✨
                  </h3>
                  <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-6">Ask our personal shopper</p>
                  <button className="w-fit px-6 py-3 bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all">
                    Open Chat
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-end mb-4">
                <h2 className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em]">
                  Results ({filteredProducts.length})
                </h2>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="-mx-6">
                  <ProductGrid products={filteredProducts} />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-[32px] flex items-center justify-center mb-6">
                    <SearchIcon className="w-8 h-8 text-gray-200" />
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-tighter italic mb-2">No items found</h3>
                  <p className="text-gray-400 text-xs font-medium max-w-[200px] mx-auto leading-relaxed">
                    Try searching for something else or explore our new drop.
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomNav />
    </main>
  );
}

