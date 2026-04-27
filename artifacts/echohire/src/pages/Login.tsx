import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import {
  BrainCircuit,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

type Errors = { email?: string; password?: string; form?: string };

export default function Login() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [email, setEmail] = useState("alex@echohire.ai");
  const [password, setPassword] = useState("demo-password");
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (): Errors => {
    const next: Errors = {};
    if (!email.trim()) {
      next.email = "Enter your email to continue.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "That doesn't look like a valid email. Try name@company.com.";
    }
    if (!password) {
      next.password = "Enter your password.";
    } else if (password.length < 6) {
      next.password = "Passwords are at least 6 characters. Check for typos.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    toast({
      title: "Welcome back, Alex",
      description: "Loading your dashboard...",
    });
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#F7FBFC]">
      {/* Left: Branded panel */}
      <div className="hidden lg:flex relative bg-gradient-to-br from-[#D6E6F2] via-[#B9D7EA] to-[#769FCD] overflow-hidden flex-col justify-between p-12">
        {/* Decorative blurs */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#F7FBFC]/40 blur-3xl pointer-events-none" />

        <Link
          href="/"
          className="relative z-10 flex items-center gap-2 text-white/90 hover:text-white text-sm font-medium transition-colors w-fit"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <div className="relative z-10 max-w-md">
          <div className="w-12 h-12 rounded bg-white/90 flex items-center justify-center mb-6 shadow-lg">
            <BrainCircuit className="w-6 h-6 text-[#769FCD]" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
            Elevate your career trajectory.
          </h2>
          <p className="text-white/90 mb-8">
            Join thousands of tech professionals using EchoHire to land their
            dream roles at top-tier companies.
          </p>
          <ul className="flex flex-col gap-3 text-sm text-white/90">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-white" /> AI mock interviews
              with feedback
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-white" /> LinkedIn profile
              optimization
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-white" /> Resume scoring
              against any job
            </li>
          </ul>
        </div>

        <div className="relative z-10 flex items-center gap-3 text-white/80 text-xs">
          <Sparkles className="w-3.5 h-3.5" />
          Trusted by engineers at FAANG-tier companies
        </div>
      </div>

      {/* Right: Form */}
      <div className="bg-[#F7FBFC] flex items-center justify-center p-6 lg:p-12 relative">
        <Link
          href="/"
          className="lg:hidden absolute top-6 left-6 flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="bg-white border-[#D6E6F2] text-slate-900 shadow-[0_30px_80px_-30px_rgba(118,159,205,0.45)]">
            <CardContent className="p-8">
              <div className="flex justify-center mb-6 lg:hidden">
                <div className="flex items-center gap-2 font-bold text-xl text-slate-900">
                  <div className="w-7 h-7 rounded bg-gradient-to-tr from-[#769FCD] to-[#B9D7EA] flex items-center justify-center">
                    <BrainCircuit className="w-4 h-4 text-white" />
                  </div>
                  EchoHire
                </div>
              </div>

              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  Welcome back!
                </h2>
                <p className="text-sm text-slate-500 mt-2">
                  Log in to continue your career journey.
                </p>
              </div>

              {errors.form && (
                <Alert
                  variant="destructive"
                  className="mb-5 border-[#B9D7EA] bg-[#D6E6F2]/60 text-[#5e87b8]"
                >
                  <AlertCircle className="w-4 h-4" />
                  <AlertDescription>{errors.form}</AlertDescription>
                </Alert>
              )}

              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                <div className="space-y-2">
                  <label
                    htmlFor="login-email"
                    className="text-sm font-medium text-slate-700"
                  >
                    Email
                  </label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="name@company.com"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email)
                        setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`bg-[#F7FBFC] border-[#D6E6F2] focus:bg-white focus-visible:ring-[#769FCD] ${
                      errors.email
                        ? "border-[#5e87b8] focus-visible:ring-[#5e87b8]"
                        : ""
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      role="alert"
                      className="text-xs text-[#5e87b8] flex items-start gap-1.5 mt-1 font-medium"
                    >
                      <AlertCircle className="w-3 h-3 mt-0.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label
                      htmlFor="login-pwd"
                      className="text-sm font-medium text-slate-700"
                    >
                      Password
                    </label>
                    <a
                      href="#"
                      className="text-xs text-[#769FCD] hover:text-[#5e87b8] font-medium"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <div className="relative">
                    <Input
                      id="login-pwd"
                      type={showPwd ? "text" : "password"}
                      placeholder="At least 6 characters"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password)
                          setErrors((p) => ({ ...p, password: undefined }));
                      }}
                      aria-invalid={!!errors.password}
                      aria-describedby={
                        errors.password ? "pwd-error" : undefined
                      }
                      className={`pr-10 bg-[#F7FBFC] border-[#D6E6F2] focus:bg-white focus-visible:ring-[#769FCD] ${
                        errors.password
                          ? "border-[#5e87b8] focus-visible:ring-[#5e87b8]"
                          : ""
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((s) => !s)}
                      aria-label={showPwd ? "Hide password" : "Show password"}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-[#769FCD] rounded"
                    >
                      {showPwd ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p
                      id="pwd-error"
                      role="alert"
                      className="text-xs text-[#5e87b8] flex items-start gap-1.5 mt-1 font-medium"
                    >
                      <AlertCircle className="w-3 h-3 mt-0.5 shrink-0" />
                      {errors.password}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#769FCD] hover:bg-[#5e87b8] text-white h-11 text-base shadow-[0_8px_24px_-8px_rgba(118,159,205,0.55)] disabled:opacity-80"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Signing you in...
                    </>
                  ) : (
                    "Log in to EchoHire"
                  )}
                </Button>
              </form>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex-1 h-px bg-[#D6E6F2]" />
                <span className="text-xs text-slate-400 uppercase font-medium tracking-wider">
                  Or continue with
                </span>
                <div className="flex-1 h-px bg-[#D6E6F2]" />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  disabled={submitting}
                  className="border-[#D6E6F2] bg-white hover:bg-[#F7FBFC] text-slate-700"
                  onClick={() => setLocation("/dashboard")}
                >
                  Google
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={submitting}
                  className="border-[#D6E6F2] bg-white hover:bg-[#F7FBFC] text-slate-700"
                  onClick={() => setLocation("/dashboard")}
                >
                  GitHub
                </Button>
              </div>

              <p className="text-center text-sm text-slate-600 mt-8">
                Don't have an account?{" "}
                <a
                  href="#"
                  className="font-semibold text-[#769FCD] hover:text-[#5e87b8]"
                >
                  Sign up
                </a>
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
