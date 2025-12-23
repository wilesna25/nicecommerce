"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Loader2
} from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, query, onSnapshot, orderBy, addDoc, serverTimestamp, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { Product } from "@/types";
import { cn } from "@/lib/utils";

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    category: "",
    material: "",
    images: [""],
    sizes: {} as any,
    occasions_of_use: [] as string[],
    size_guide: {} as any,
    isDrop: false,
    releaseDate: ""
  });

  useEffect(() => {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const prods = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Product[];
      setProducts(prods);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this product? ✨")) {
      try {
        await deleteDoc(doc(db, "products", id));
      } catch (err) {
        console.error("Delete error:", err);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const submissionData = {
        ...formData,
        releaseDate: formData.releaseDate ? new Date(formData.releaseDate) : null
      };

      if (editingProduct) {
        await updateDoc(doc(db, "products", editingProduct.id), {
          ...submissionData,
          updatedAt: serverTimestamp()
        });
      } else {
        await addDoc(collection(db, "products"), {
          ...submissionData,
          createdAt: serverTimestamp()
        });
      }
      setIsModalOpen(false);
      setEditingProduct(null);
      resetForm();
    } catch (err) {
      console.error("Submit error:", err);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: 0,
      category: "",
      material: "",
      images: [""],
      sizes: {},
      occasions_of_use: [],
      size_guide: {},
      isDrop: false,
      releaseDate: ""
    });
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search products by name or category..."
            className="w-full h-14 bg-white rounded-[24px] pl-12 pr-6 text-sm font-bold shadow-sm border-none focus:ring-2 focus:ring-black outline-none transition-all placeholder:text-gray-300"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <button className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors">
            <Filter className="w-5 h-5 text-gray-400" />
          </button>
          <button 
            onClick={() => {
              setEditingProduct(null);
              resetForm();
              setIsModalOpen(true);
            }}
            className="h-14 px-8 bg-black text-white rounded-[20px] flex items-center gap-3 shadow-lg shadow-black/10 hover:shadow-black/20 transition-all active:scale-95 flex-grow md:flex-grow-0"
          >
            <Plus className="w-5 h-5" />
            <span className="text-[11px] font-black uppercase tracking-widest italic">Create Product</span>
          </button>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Product</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Category</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Price</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Inventory</th>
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
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <p className="text-gray-400 font-bold italic tracking-tighter uppercase">No products found</p>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                          {p.images?.[0] ? (
                            <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                          ) : (
                            <ImageIcon className="w-6 h-6 text-gray-300 m-auto" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-black uppercase tracking-tight">{p.name}</p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest italic">ID: {p.id.slice(0, 8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-[10px] font-black uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-full text-gray-600 italic">
                        {p.category}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-sm font-black italic tracking-tighter">
                      ${p.price.toLocaleString()}
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-1">
                        {Object.entries(p.sizes || {}).map(([size, stock]) => (
                          <div key={size} className="flex items-center gap-2">
                            <span className="text-[9px] font-black text-gray-400 uppercase w-4">{size}</span>
                            <div className="flex-grow h-1.5 bg-gray-100 rounded-full max-w-[40px] overflow-hidden">
                              <div 
                                className={cn(
                                  "h-full rounded-full transition-all",
                                  (stock as number) > 5 ? "bg-black" : (stock as number) > 0 ? "bg-orange-500" : "bg-red-500"
                                )}
                                style={{ width: `${Math.min(100, (stock as number) * 10)}%` }}
                              />
                            </div>
                            <span className="text-[9px] font-black italic">{stock as number}</span>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => {
                            setEditingProduct(p);
                            const releaseDateStr = p.releaseDate?.seconds 
                              ? new Date(p.releaseDate.seconds * 1000).toISOString().slice(0, 16)
                              : p.releaseDate ? new Date(p.releaseDate).toISOString().slice(0, 16) : "";
                            
                            setFormData({
                              ...p,
                              images: p.images || [""],
                              sizes: p.sizes || {},
                              occasions_of_use: p.occasions_of_use || [],
                              size_guide: p.size_guide || {},
                              isDrop: p.isDrop || false,
                              releaseDate: releaseDateStr
                            });
                            setIsModalOpen(true);
                          }}
                          className="w-10 h-10 bg-gray-50 text-gray-400 hover:text-black hover:bg-white border border-gray-50 hover:border-black rounded-xl flex items-center justify-center transition-all active:scale-90"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(p.id)}
                          className="w-10 h-10 bg-red-50 text-red-400 hover:text-red-600 border border-red-50 hover:border-red-200 rounded-xl flex items-center justify-center transition-all active:scale-90"
                        >
                          <Trash2 className="w-4 h-4" />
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

      {/* Create/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-y-12 right-12 w-full max-w-xl bg-white rounded-[48px] shadow-2xl z-[201] overflow-hidden flex flex-col p-10"
            >
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Product Details</h2>
                  <h3 className="text-3xl font-black uppercase tracking-tighter italic">{editingProduct ? "Edit" : "Create"} Product</h3>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="w-12 h-12 bg-gray-50 flex items-center justify-center rounded-2xl text-gray-400 hover:text-black transition-colors"
                >
                  <Plus className="w-6 h-6 rotate-45" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto space-y-8 pr-4 custom-scrollbar">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Product Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full h-16 bg-gray-50 rounded-3xl px-6 text-sm font-bold outline-none border-2 border-transparent focus:border-black transition-all"
                      placeholder="e.g. Minimalist Hoodie"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Price ($)</label>
                      <input 
                        required
                        type="number" 
                        className="w-full h-16 bg-gray-50 rounded-3xl px-6 text-sm font-bold outline-none border-2 border-transparent focus:border-black transition-all"
                        placeholder="0.00"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Category</label>
                      <select 
                        required
                        className="w-full h-16 bg-gray-50 rounded-3xl px-6 text-sm font-bold outline-none border-2 border-transparent focus:border-black transition-all appearance-none italic uppercase tracking-tighter"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      >
                        <option value="">Select...</option>
                        <option value="T-Shirts">T-Shirts</option>
                        <option value="Pants">Pants</option>
                        <option value="Outerwear">Outerwear</option>
                        <option value="Accessories">Accessories</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Description</label>
                  <textarea 
                    required
                    className="w-full h-32 bg-gray-50 rounded-[32px] p-6 text-sm font-bold outline-none border-2 border-transparent focus:border-black transition-all resize-none"
                    placeholder="Tell the story of this piece..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Image URL</label>
                  <div className="flex gap-2">
                    <input 
                      required
                      type="url" 
                      className="flex-grow h-16 bg-gray-50 rounded-3xl px-6 text-sm font-bold outline-none border-2 border-transparent focus:border-black transition-all"
                      placeholder="https://..."
                      value={formData.images[0]}
                      onChange={(e) => setFormData({ ...formData, images: [e.target.value] })}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Material Details</label>
                  <input 
                    type="text" 
                    className="w-full h-16 bg-gray-50 rounded-3xl px-6 text-sm font-bold outline-none border-2 border-transparent focus:border-black transition-all"
                    placeholder="e.g. 100% Organic French Terry"
                    value={formData.material}
                    onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                  />
                </div>

                <div className="bg-gray-50 rounded-[32px] p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-black uppercase tracking-tight">Scheduled Drop</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest italic">Enable countdown & waitlist</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, isDrop: !formData.isDrop })}
                      className={cn(
                        "w-12 h-6 rounded-full transition-all relative",
                        formData.isDrop ? "bg-black" : "bg-gray-200"
                      )}
                    >
                      <div className={cn(
                        "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                        formData.isDrop ? "left-7" : "left-1"
                      )} />
                    </button>
                  </div>

                  {formData.isDrop && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="space-y-1 pt-2"
                    >
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Release Date & Time</label>
                      <input 
                        required={formData.isDrop}
                        type="datetime-local" 
                        className="w-full h-16 bg-white rounded-3xl px-6 text-sm font-bold outline-none border-2 border-transparent focus:border-black transition-all"
                        value={formData.releaseDate}
                        onChange={(e) => setFormData({ ...formData, releaseDate: e.target.value })}
                      />
                    </motion.div>
                  )}
                </div>

                <button 
                  type="submit"
                  className="w-full h-20 bg-black text-white rounded-[32px] font-black text-xl uppercase tracking-tighter italic shadow-xl shadow-black/10 hover:shadow-black/20 transition-all active:scale-[0.98] mt-4"
                >
                  {editingProduct ? "Update" : "Save"} Product
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

