"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { auth, googleProvider } from "@/lib/firebase";
import { 
  signInWithPopup, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  sendPasswordResetEmail 
} from "firebase/auth";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowRight, Loader2, ShieldCheck, Mail, Lock, UserPlus, KeyRound, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type AuthMode = "login" | "signup" | "reset";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.push("/");
      } else {
        setCheckingAuth(false);
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      router.push("/");
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (mode === "login") {
        await signInWithEmailAndPassword(auth, email, password);
        router.push("/");
      } else if (mode === "signup") {
        await createUserWithEmailAndPassword(auth, email, password);
        router.push("/");
      } else if (mode === "reset") {
        await sendPasswordResetEmail(auth, email);
        setMessage("Check your email for password reset instructions ✨");
      }
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-[#FDFDFD]">
        <Loader2 className="w-8 h-8 animate-spin text-black" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FDFDFD] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-black/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-black/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-md w-full space-y-8 relative z-10"
      >
        {/* Logo & Branding */}
        <div className="text-center space-y-4">
          <Link href="/">
            <h1 className="text-4xl font-black tracking-tighter uppercase italic inline-block">
              NiceCommerce
            </h1>
          </Link>
          <div className="flex items-center justify-center gap-2">
            <div className="h-px w-8 bg-gray-200" />
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">
              Elite Shopping Experience
            </p>
            <div className="h-px w-8 bg-gray-200" />
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-[48px] p-8 shadow-2xl shadow-black/5 border border-gray-100/50 space-y-8">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-black uppercase tracking-tighter italic leading-none">
                {mode === "login" && "Welcome Back ✨"}
                {mode === "signup" && "Join Us ✨"}
                {mode === "reset" && "Reset Access ⏳"}
              </h2>
              {mode !== "login" && (
                <button 
                  onClick={() => setMode("login")}
                  className="p-2 hover:bg-gray-50 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
            </div>
            <p className="text-gray-400 text-xs font-medium leading-relaxed">
              {mode === "login" && "Sign in to access your personal shopper and exclusive drops."}
              {mode === "signup" && "Create your account to unlock personalized styling and early access."}
              {mode === "reset" && "Enter your email and we'll send you a recovery link."}
            </p>
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-4">
            {error && (
              <div className="p-4 bg-red-50 rounded-2xl border border-red-100 text-[10px] font-bold text-red-500 uppercase tracking-widest text-center">
                {error}
              </div>
            )}
            {message && (
              <div className="p-4 bg-green-50 rounded-2xl border border-green-100 text-[10px] font-bold text-green-600 uppercase tracking-widest text-center">
                {message}
              </div>
            )}

            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  className="w-full h-14 bg-gray-50 rounded-[20px] pl-11 pr-4 text-sm font-bold focus:ring-2 focus:ring-black outline-none transition-all placeholder:text-gray-300"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              
              {mode !== "reset" && (
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    required
                    type="password"
                    placeholder="Password"
                    className="w-full h-14 bg-gray-50 rounded-[20px] pl-11 pr-4 text-sm font-bold focus:ring-2 focus:ring-black outline-none transition-all placeholder:text-gray-300"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-16 bg-black text-white rounded-[24px] flex items-center justify-center gap-3 font-bold text-lg active:scale-[0.98] transition-all relative overflow-hidden group shadow-xl shadow-black/10"
            >
              {loading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>
                  {mode === "login" && "Sign In"}
                  {mode === "signup" && "Create Account"}
                  {mode === "reset" && "Send Reset Link"}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {mode === "login" && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-px flex-grow bg-gray-100" />
                <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Or</span>
                <div className="h-px flex-grow bg-gray-100" />
              </div>

              <button
                onClick={handleGoogleLogin}
                className="w-full h-14 bg-white border border-gray-100 rounded-[20px] flex items-center justify-center gap-3 text-sm font-bold hover:bg-gray-50 transition-all active:scale-[0.98]"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.27.81-.57z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>

              <div className="flex flex-col gap-4 text-center">
                <button 
                  onClick={() => setMode("signup")}
                  className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] hover:text-black transition-colors flex items-center justify-center gap-2"
                >
                  <UserPlus className="w-3 h-3" /> New here? Create account
                </button>
                <button 
                  onClick={() => setMode("reset")}
                  className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] hover:text-black transition-colors flex items-center justify-center gap-2"
                >
                  <KeyRound className="w-3 h-3" /> Forgot password?
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-[32px] space-y-2 border border-gray-100/50 shadow-sm">
            <Sparkles className="w-5 h-5 text-black" />
            <p className="text-[10px] font-black uppercase tracking-widest">Personal AI</p>
            <p className="text-[9px] text-gray-400 font-medium leading-tight">Get custom styling advice 24/7.</p>
          </div>
          <div className="bg-white p-6 rounded-[32px] space-y-2 border border-gray-100/50 shadow-sm">
            <ShieldCheck className="w-5 h-5 text-black" />
            <p className="text-[10px] font-black uppercase tracking-widest">Secure Drops</p>
            <p className="text-[9px] text-gray-400 font-medium leading-tight">Priority access to limited drops.</p>
          </div>
        </div>

        {/* Footer Link */}
        <div className="text-center pt-4">
          <Link href="/" className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] hover:text-black transition-colors">
            Return to Storefront
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
