"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, X, MessageSquare, Sparkles, Loader2 } from "lucide-react";
import { useChatStore } from "@/stores/useChatStore";
import { auth, db } from "@/lib/firebase";
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  onSnapshot, 
  serverTimestamp,
  limit
} from "firebase/firestore";
import { signInAnonymously, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { googleProvider } from "@/lib/firebase";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

export function ChatWidget() {
  const { 
    isOpen, 
    setIsOpen, 
    currentProduct, 
    messages, 
    setMessages 
  } = useChatStore();
  
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showProactive, setShowProactive] = useState(false);
  const [hasBeenDismissed, setHasBeenDismissed] = useState(false);
  const [user, setUser] = useState<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currUser) => {
      setUser(currUser);
    });
    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error("Login Error:", err);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Logout Error:", err);
    }
  };

  // Proactive message timer
  useEffect(() => {
    if (hasBeenDismissed) return;

    const timer = setTimeout(() => {
      if (!isOpen && currentProduct) {
        setShowProactive(true);
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [currentProduct, isOpen, hasBeenDismissed]);

  // Firestore Real-time listener
  useEffect(() => {
    if (!user) return;

    const chatQuery = query(
      collection(db, "users", user.uid, "chats"),
      orderBy("timestamp", "asc")
    );

    const unsubscribe = onSnapshot(chatQuery, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as any[];
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, [user, setMessages]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isTyping || !user) return;

    const userMessage = inputValue;
    setInputValue("");
    setIsTyping(true);

    try {
      // 1. Save User Message to Firestore (Security Strategy A)
      const userDocRef = await addDoc(collection(db, "users", user.uid, "chats"), {
        role: "user",
        content: userMessage,
        timestamp: serverTimestamp(),
        productId: currentProduct?.id || null
      });

      // 2. Call Gemini API
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, { role: "user", content: userMessage }],
          currentProduct
        }),
      });

      if (!response.ok) throw new Error("API call failed");
      const data = await response.json();

      // 3. Save AI Response to Firestore
      await addDoc(collection(db, "users", user.uid, "chats"), {
        role: "assistant",
        content: data.text,
        timestamp: serverTimestamp(),
        productId: currentProduct?.id || null
      });

    } catch (error) {
      console.error("Chat Error:", error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-28 right-6 z-50 flex flex-col items-end">
      {/* Proactive Bubble */}
      <AnimatePresence>
        {showProactive && !isOpen && currentProduct && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="mb-4 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 max-w-[240px] relative"
          >
            <button 
              onClick={() => {
                setShowProactive(false);
                setHasBeenDismissed(true);
              }}
              className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-md border border-gray-100"
            >
              <X className="w-3 h-3" />
            </button>
            <p className="text-sm font-medium leading-relaxed">
              ✨ Hi! I see you&apos;re looking at the <span className="font-bold">{currentProduct.name}</span>. 
              {currentProduct.occasions_of_use && currentProduct.occasions_of_use.length > 0 ? (
                ` It's perfect for ${currentProduct.occasions_of_use[0].toLowerCase()}.`
              ) : (
                " It's a great choice!"
              )} Can I help you with your size?
            </p>
            <button 
              onClick={() => {
                setIsOpen(true);
                setShowProactive(false);
              }}
              className="mt-3 text-xs font-bold text-black flex items-center gap-1 hover:underline"
            >
              Chat with me <Sparkles className="w-3 h-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="bg-white w-[90vw] max-w-[360px] h-[500px] rounded-[32px] shadow-2xl border border-gray-100 flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Personal Shopper</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-gray-400 font-medium uppercase">Online ✨</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {user && !user.isAnonymous ? (
                  <button 
                    onClick={handleLogout}
                    title="Logout"
                    className="p-2 hover:bg-gray-50 rounded-full transition-colors group"
                  >
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="User" className="w-5 h-5 rounded-full" />
                    ) : (
                      <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center text-[8px] font-bold">
                        {user.email?.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </button>
                ) : (
                  <button 
                    onClick={handleGoogleLogin}
                    title="Login with Google"
                    className="p-2 hover:bg-gray-50 rounded-full transition-colors"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.27.81-.57z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </button>
                )}
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-gray-50 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-grow overflow-y-auto p-6 space-y-4 scroll-smooth"
            >
              {!user && (
                <div className="flex flex-col items-center justify-center h-full text-center p-6 space-y-4">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-2">
                    <Sparkles className="w-8 h-8 text-black" />
                  </div>
                  <p className="text-sm text-gray-500">
                    Sign in to chat with your personal shopper and save your style history ✨
                  </p>
                  <button
                    onClick={handleGoogleLogin}
                    className="w-full h-12 bg-white border border-gray-200 rounded-xl flex items-center justify-center gap-3 text-sm font-bold hover:bg-gray-50 transition-all shadow-sm active:scale-95"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.27.81-.57z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </button>
                </div>
              )}

              {user && messages.length === 0 && (
                <div className="text-center py-10 px-4">
                  <p className="text-sm text-gray-400 leading-relaxed">
                    ✨ Welcome! I&apos;m your personal shopper. Ask me anything about sizes, materials, or style advice.
                  </p>
                </div>
              )}
              {messages.map((m, idx) => (
                <div
                  key={m.id || idx}
                  className={cn(
                    "flex flex-col max-w-[85%]",
                    m.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div
                    className={cn(
                      "px-4 py-3 rounded-2xl text-sm leading-relaxed",
                      m.role === "user" 
                        ? "bg-black text-white rounded-tr-none" 
                        : "bg-gray-100 text-black rounded-tl-none"
                    )}
                  >
                    {m.content}
                  </div>
                  <span className="text-[9px] text-gray-300 mt-1 font-medium">
                    {m.timestamp?.seconds ? format(new Date(m.timestamp.seconds * 1000), 'HH:mm') : '...'}
                  </span>
                </div>
              ))}
              {isTyping && (
                <div className="flex items-center gap-2 text-gray-400 ml-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-xs font-medium italic">Thinking ✨...</span>
                </div>
              )}
            </div>

            {/* Input */}
            <form 
              onSubmit={handleSendMessage}
              className="p-4 border-t border-gray-50 bg-white"
            >
              <div className="relative flex items-center">
                <input
                  type="text"
                  disabled={!user || isTyping}
                  placeholder={user ? "Ask for advice..." : "Sign in to chat..."}
                  className="w-full h-12 bg-gray-50 rounded-2xl px-5 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 transition-all disabled:opacity-50"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={!user || !inputValue.trim() || isTyping}
                  className="absolute right-2 p-2 bg-black text-white rounded-xl active:scale-90 transition-all disabled:bg-gray-200"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all",
          isOpen ? "bg-white text-black border border-gray-100" : "bg-black text-white"
        )}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </motion.button>
    </div>
  );
}

