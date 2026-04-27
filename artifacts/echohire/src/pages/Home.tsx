import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  ChevronRight,
  BrainCircuit,
  Sparkles,
  Shield,
  Zap,
  Loader2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type PlanId = "starter" | "pro" | "team";

const PLAN_DETAILS: Record<PlanId, { name: string; price: string }> = {
  starter: { name: "Starter", price: "$49/mo" },
  pro: { name: "Pro", price: "$99/mo" },
  team: { name: "Team", price: "$79/user/mo" },
};

export default function Home() {
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [purchasing, setPurchasing] = useState<PlanId | null>(null);

  const handlePurchase = (plan: PlanId) => {
    if (purchasing) return;
    setPurchasing(plan);
    const details = PLAN_DETAILS[plan];
    window.setTimeout(() => {
      setPurchasing(null);
      toast({
        title: `${details.name} bundle purchased`,
        description: `Your ${details.name} plan (${details.price}) is now active. Redirecting to your dashboard.`,
      });
      window.setTimeout(() => navigate("/dashboard"), 900);
    }, 1600);
  };

  return (
    <div className="min-h-screen bg-[#F7FBFC] text-slate-900 selection:bg-[#B9D7EA] overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#D6E6F2] bg-[#F7FBFC]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl tracking-tight"
          >
            <div className="w-7 h-7 rounded bg-gradient-to-tr from-[#769FCD] to-[#B9D7EA] flex items-center justify-center">
              <BrainCircuit className="w-4 h-4 text-white" />
            </div>
            EchoHire
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-[#769FCD] transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-[#769FCD] transition-colors">
              Pricing
            </a>
            <Link href="/login" className="hover:text-[#769FCD] transition-colors">
              Log in
            </Link>
            <Link href="/login">
              <Button className="bg-[#769FCD] hover:bg-[#5e87b8] text-white rounded-full px-6">
                Get Started
              </Button>
            </Link>
          </div>
          <Link href="/login" className="md:hidden">
            <Button className="bg-[#769FCD] hover:bg-[#5e87b8] text-white rounded-full px-5 h-9 text-sm">
              Sign in
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 max-w-7xl mx-auto relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#B9D7EA]/40 blur-[120px] rounded-full pointer-events-none" />

        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <Badge
              variant="outline"
              className="w-fit border-[#B9D7EA] text-[#5e87b8] bg-[#D6E6F2]/60 px-3 py-1 rounded-full text-xs font-medium"
            >
              EchoHire 2.0 is now live{" "}
              <ChevronRight className="inline w-3 h-3 ml-1" />
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] text-slate-900">
              Master your tech career with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#769FCD] to-[#5e87b8]">
                AI precision.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg">
              The platform to optimize your LinkedIn, master mock interviews,
              and tailor your resume with real-time AI feedback.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link href="/login">
                <Button
                  size="lg"
                  className="bg-[#769FCD] hover:bg-[#5e87b8] text-white rounded-full px-8 h-12 text-base shadow-[0_8px_24px_-8px_rgba(118,159,205,0.55)]"
                >
                  Start for free
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-[#B9D7EA] hover:bg-[#D6E6F2]/40 text-slate-700 bg-white rounded-full px-8 h-12 text-base"
                >
                  View demo
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-4 mt-8 text-sm text-slate-500">
              <div className="flex -space-x-2">
                <img
                  src="/images/avatar-1.png"
                  alt="User"
                  className="w-8 h-8 rounded-full border-2 border-[#F7FBFC] object-cover"
                />
                <img
                  src="/images/avatar-2.png"
                  alt="User"
                  className="w-8 h-8 rounded-full border-2 border-[#F7FBFC] object-cover"
                />
                <div className="w-8 h-8 rounded-full border-2 border-[#F7FBFC] bg-[#D6E6F2] text-[#5e87b8] flex items-center justify-center text-xs font-medium">
                  +2k
                </div>
              </div>
              <p>Trusted by top engineers at FAANG</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#D6E6F2] shadow-[0_30px_80px_-30px_rgba(118,159,205,0.45)] relative bg-white">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#769FCD]/15 to-transparent mix-blend-multiply z-10" />
              <img
                src="/images/hero-ai.png"
                alt="AI Brain Visual"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature highlights */}
      <section id="features" className="py-20 px-6 border-t border-[#D6E6F2]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-slate-900">
              Everything you need to land the offer
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Four interconnected tools, one career command center.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: BrainCircuit,
                title: "Mock Interviews",
                desc: "Adaptive AI interviewer with real-time feedback on every answer.",
              },
              {
                icon: Sparkles,
                title: "LinkedIn Optimizer",
                desc: "Rewrite your headline and summary to rank in recruiter searches.",
              },
              {
                icon: Shield,
                title: "Resume Analysis",
                desc: "Match scoring against any job description with bullet-level edits.",
              },
              {
                icon: Zap,
                title: "Skill Insights",
                desc: "Track progress across communication, technical depth, and design.",
              },
            ].map((f) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <Card className="bg-white border-[#D6E6F2] hover:border-[#B9D7EA] hover:shadow-[0_8px_28px_-12px_rgba(118,159,205,0.35)] transition-all h-full">
                  <CardContent className="p-6">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-[#769FCD] to-[#B9D7EA] flex items-center justify-center mb-4">
                      <f.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-slate-900 font-semibold text-lg mb-2">
                      {f.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {f.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="py-24 px-6 border-t border-[#D6E6F2] relative bg-gradient-to-b from-[#F7FBFC] to-[#D6E6F2]/30"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-slate-900">
              Simple, transparent pricing
            </h2>
            <p className="text-slate-500 text-lg">
              Invest in your career. Upgrade your toolset.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            {/* Starter */}
            <Card className="bg-white border-[#D6E6F2] text-slate-900 shadow-sm">
              <CardContent className="p-8">
                <h3 className="text-xl font-medium text-slate-600 mb-2">Starter</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold">$49</span>
                  <span className="text-slate-400">/month</span>
                </div>
                <ul className="space-y-4 mb-8 text-slate-600 text-sm">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#769FCD]" /> 5 Mock
                    Interviews/mo
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#769FCD]" /> Basic
                    Resume Analysis
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#769FCD]" /> Standard
                    AI Models
                  </li>
                </ul>
                <Button
                  onClick={() => handlePurchase("starter")}
                  disabled={purchasing !== null}
                  aria-busy={purchasing === "starter"}
                  className="w-full bg-[#D6E6F2] hover:bg-[#B9D7EA] text-[#5e87b8] border-none disabled:opacity-90"
                >
                  {purchasing === "starter" ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing…
                    </>
                  ) : (
                    "Choose Starter"
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Pro */}
            <motion.div whileHover={{ y: -5 }} className="relative">
              <div className="absolute inset-0 bg-gradient-to-b from-[#769FCD] to-[#B9D7EA] rounded-xl blur-xl opacity-40" />
              <Card className="bg-white border-[#769FCD]/40 text-slate-900 relative z-10 scale-105 shadow-[0_20px_60px_-20px_rgba(118,159,205,0.55)]">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#769FCD] to-[#B9D7EA] rounded-t-xl" />
                <CardContent className="p-8">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#769FCD] to-[#5e87b8]">
                      Pro
                    </h3>
                    <Badge className="bg-[#D6E6F2] text-[#5e87b8] border-[#B9D7EA]">
                      Recommended
                    </Badge>
                  </div>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-5xl font-bold text-slate-900">$99</span>
                    <span className="text-slate-400">/month</span>
                  </div>
                  <ul className="space-y-4 mb-8 text-slate-700 text-sm">
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#769FCD]" /> Unlimited
                      Mock Interviews
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#769FCD]" /> Advanced
                      Resume Analysis
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#769FCD]" /> LinkedIn
                      Optimization
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#769FCD]" /> GPT-4o &
                      Claude 3.5 Models
                    </li>
                  </ul>
                  <Button
                    onClick={() => handlePurchase("pro")}
                    disabled={purchasing !== null}
                    aria-busy={purchasing === "pro"}
                    className="w-full bg-[#769FCD] hover:bg-[#5e87b8] text-white shadow-[0_8px_24px_-8px_rgba(118,159,205,0.55)] border-none h-12 disabled:opacity-90"
                  >
                    {purchasing === "pro" ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing your bundle…
                      </>
                    ) : (
                      "Get Pro"
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Team */}
            <Card className="bg-white border-[#D6E6F2] text-slate-900 shadow-sm">
              <CardContent className="p-8">
                <h3 className="text-xl font-medium text-slate-600 mb-2">Team</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold">$79</span>
                  <span className="text-slate-400">/user/mo</span>
                </div>
                <ul className="space-y-4 mb-8 text-slate-600 text-sm">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#769FCD]" /> Everything
                    in Pro
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#769FCD]" /> Admin
                    Dashboard
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#769FCD]" /> Team
                    Analytics
                  </li>
                </ul>
                <Button
                  onClick={() => handlePurchase("team")}
                  disabled={purchasing !== null}
                  aria-busy={purchasing === "team"}
                  className="w-full bg-[#D6E6F2] hover:bg-[#B9D7EA] text-[#5e87b8] border-none disabled:opacity-90"
                >
                  {purchasing === "team" ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing…
                    </>
                  ) : (
                    "Choose Team"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-[#D6E6F2]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-slate-900">
            Ready to land your next role?
          </h2>
          <p className="text-slate-500 text-lg mb-8 max-w-xl mx-auto">
            Sign in and explore the dashboard, mock interview studio, LinkedIn
            optimizer, and resume analyzer.
          </p>
          <Link href="/login">
            <Button
              size="lg"
              className="bg-[#769FCD] hover:bg-[#5e87b8] text-white rounded-full px-8 h-12 text-base shadow-[0_8px_24px_-8px_rgba(118,159,205,0.55)]"
            >
              Get started — it's free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#D6E6F2] text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} EchoHire AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
