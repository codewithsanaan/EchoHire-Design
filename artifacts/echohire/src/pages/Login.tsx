import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@workspace/replit-auth-web";
import { BrainCircuit, ArrowLeft, Sparkles, LogIn } from "lucide-react";

export default function Login() {
  const [, setLocation] = useLocation();
  const { isAuthenticated, isLoading, login } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      setLocation("/dashboard");
    }
  }, [isAuthenticated, isLoading, setLocation]);

  return (
    <div className="min-h-screen flex bg-[#F7FBFC]">
      {/* Left decorative panel */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-[#D6E6F2] via-[#B9D7EA] to-[#769FCD] p-12 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-white/40"
              style={{
                width: `${100 + i * 60}px`,
                height: `${100 + i * 60}px`,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
              animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.4 }}
            />
          ))}
        </div>

        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-white relative z-10">
          <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <BrainCircuit className="w-5 h-5 text-white" />
          </div>
          EchoHire
        </Link>

        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-white/90 text-sm font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5" /> AI-powered career growth
            </div>
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              Your next role<br />starts here.
            </h2>
            <p className="text-white/80 text-lg leading-relaxed max-w-md">
              Practice with Echo, your AI interviewer. Get resume feedback. Land the role you deserve.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-10 grid grid-cols-3 gap-4"
          >
            {[
              { stat: "50k+", label: "Interviews practiced" },
              { stat: "92%", label: "Avg. match rate" },
              { stat: "4.9★", label: "User rating" },
            ].map((item) => (
              <div key={item.stat} className="bg-white/15 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl font-bold text-white">{item.stat}</div>
                <div className="text-white/70 text-xs mt-0.5">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative z-10 text-white/50 text-xs">
          © 2026 EchoHire. All rights reserved.
        </div>
      </motion.div>

      {/* Right login panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-[#769FCD] mb-8 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to home
          </Link>

          <div className="lg:hidden flex items-center gap-2 font-bold text-xl mb-8">
            <div className="w-7 h-7 rounded bg-gradient-to-tr from-[#769FCD] to-[#B9D7EA] flex items-center justify-center">
              <BrainCircuit className="w-4 h-4 text-white" />
            </div>
            EchoHire
          </div>

          <h1 className="text-2xl font-bold text-slate-900 mb-1">Welcome back</h1>
          <p className="text-slate-500 mb-8">Sign in to continue your career journey.</p>

          <Card className="border-[#D6E6F2] shadow-sm">
            <CardContent className="p-8 flex flex-col items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#769FCD] to-[#B9D7EA] flex items-center justify-center shadow-[0_8px_24px_-8px_rgba(118,159,205,0.55)]">
                <BrainCircuit className="w-8 h-8 text-white" />
              </div>

              <div className="text-center">
                <h2 className="font-semibold text-slate-800 mb-1">Sign in with Replit</h2>
                <p className="text-sm text-slate-500">
                  Use your Replit account to access EchoHire securely — no new password needed.
                </p>
              </div>

              <Button
                onClick={login}
                disabled={isLoading}
                className="w-full bg-[#769FCD] hover:bg-[#5e87b8] text-white h-12 text-base font-medium gap-2 shadow-[0_4px_16px_-4px_rgba(118,159,205,0.5)]"
              >
                <LogIn className="w-4 h-4" />
                Continue with Replit
              </Button>

              <p className="text-xs text-slate-400 text-center">
                By continuing you agree to our{" "}
                <span className="text-[#769FCD] cursor-pointer hover:underline">Terms of Service</span>
                {" "}and{" "}
                <span className="text-[#769FCD] cursor-pointer hover:underline">Privacy Policy</span>.
              </p>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-slate-400 mt-6">
            Don't have a Replit account?{" "}
            <a
              href="https://replit.com/signup"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#769FCD] hover:underline font-medium"
            >
              Create one free
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
