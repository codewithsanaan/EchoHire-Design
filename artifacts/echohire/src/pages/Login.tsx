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
    // Simulate auth call (visible system status — heuristic 1)
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    toast({
      title: "Welcome back, Alex",
      description: "Loading your dashboard...",
    });
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#0B1120]">
      {/* Left: Image */}
      <div className="hidden lg:block relative bg-black overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-[#0B1120] z-10 mix-blend-multiply" />
        <img
          src="/images/auth-bg.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-[#0B1120]/40 z-20" />

        <Link
          href="/"
          className="absolute top-8 left-8 z-30 flex items-center gap-2 text-blue-100/80 hover:text-white text-sm font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <div className="absolute bottom-16 left-12 z-30 max-w-md">
          <div className="w-12 h-12 rounded bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center mb-6">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4 leading-tight">
            Elevate your career trajectory.
          </h2>
          <p className="text-blue-100/80">
            Join thousands of tech professionals using EchoHire to land their
            dream roles at top-tier companies.
          </p>
        </div>
      </div>

      {/* Right: Form */}
      <div className="bg-[#0B1120] flex items-center justify-center p-6 lg:p-12 relative">
        <Link
          href="/"
          className="lg:hidden absolute top-6 left-6 flex items-center gap-2 text-blue-100/80 hover:text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="bg-white border-white text-gray-900 shadow-2xl">
            <CardContent className="p-8">
              <div className="flex justify-center mb-6 lg:hidden">
                <div className="flex items-center gap-2 font-bold text-xl text-gray-900">
                  <div className="w-7 h-7 rounded bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center">
                    <BrainCircuit className="w-4 h-4 text-white" />
                  </div>
                  EchoHire
                </div>
              </div>

              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                  Welcome back!
                </h2>
                <p className="text-sm text-gray-500 mt-2">
                  Log in to continue your career journey.
                </p>
              </div>

              {errors.form && (
                <Alert
                  variant="destructive"
                  className="mb-5 border-red-200 bg-red-50 text-red-800"
                >
                  <AlertCircle className="w-4 h-4" />
                  <AlertDescription>{errors.form}</AlertDescription>
                </Alert>
              )}

              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                <div className="space-y-2">
                  <label
                    htmlFor="login-email"
                    className="text-sm font-medium text-gray-700"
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
                    className={`bg-gray-50 border-gray-200 focus:bg-white ${
                      errors.email
                        ? "border-red-400 focus-visible:ring-red-400"
                        : ""
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      role="alert"
                      className="text-xs text-red-600 flex items-start gap-1.5 mt-1"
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
                      className="text-sm font-medium text-gray-700"
                    >
                      Password
                    </label>
                    <a
                      href="#"
                      className="text-xs text-blue-600 hover:text-blue-700 font-medium"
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
                      className={`pr-10 bg-gray-50 border-gray-200 focus:bg-white ${
                        errors.password
                          ? "border-red-400 focus-visible:ring-red-400"
                          : ""
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((s) => !s)}
                      aria-label={showPwd ? "Hide password" : "Show password"}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-gray-600 rounded"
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
                      className="text-xs text-red-600 flex items-start gap-1.5 mt-1"
                    >
                      <AlertCircle className="w-3 h-3 mt-0.5 shrink-0" />
                      {errors.password}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 text-base shadow-sm disabled:opacity-80"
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
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-xs text-gray-500 uppercase font-medium tracking-wider">
                  Or continue with
                </span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  disabled={submitting}
                  className="border-gray-200 bg-white hover:bg-gray-50 text-gray-700"
                  onClick={() => setLocation("/dashboard")}
                >
                  Google
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={submitting}
                  className="border-gray-200 bg-white hover:bg-gray-50 text-gray-700"
                  onClick={() => setLocation("/dashboard")}
                >
                  GitHub
                </Button>
              </div>

              <p className="text-center text-sm text-gray-600 mt-8">
                Don't have an account?{" "}
                <a
                  href="#"
                  className="font-semibold text-blue-600 hover:text-blue-700"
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
