import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BrainCircuit, ArrowLeft } from "lucide-react";

export default function Login() {
  const [, setLocation] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#0B1120]">
      {/* Left: Image */}
      <div className="hidden lg:block relative bg-black overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-[#0B1120] z-10 mix-blend-multiply" />
        <img
          src="/images/auth-bg.png"
          alt="Futuristic Tech"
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

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Email</label>
                  <Input
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    defaultValue="alex@echohire.ai"
                    className="bg-gray-50 border-gray-200 focus:bg-white"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-gray-700">
                      Password
                    </label>
                    <a
                      href="#"
                      className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    autoComplete="current-password"
                    defaultValue="demo-password"
                    className="bg-gray-50 border-gray-200 focus:bg-white"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 text-base shadow-sm"
                >
                  Log in to EchoHire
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
                  variant="outline"
                  className="border-gray-200 bg-white hover:bg-gray-50 text-gray-700"
                  onClick={() => setLocation("/dashboard")}
                >
                  Google
                </Button>
                <Button
                  variant="outline"
                  className="border-gray-200 bg-white hover:bg-gray-50 text-gray-700"
                  onClick={() => setLocation("/dashboard")}
                >
                  GitHub
                </Button>
              </div>

              <p className="text-center text-sm text-gray-600 mt-8">
                Don't have an account?{" "}
                <a href="#" className="font-semibold text-blue-600 hover:text-blue-700">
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
