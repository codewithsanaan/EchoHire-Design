import { Link } from "wouter";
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
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B1120] text-white selection:bg-blue-500/30 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0B1120]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-7 h-7 rounded bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center">
              <BrainCircuit className="w-4 h-4 text-white" />
            </div>
            EchoHire
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
            <Link href="/login" className="hover:text-white transition-colors">
              Log in
            </Link>
            <Link href="/login">
              <Button className="bg-blue-600 hover:bg-blue-500 text-white rounded-full px-6">
                Get Started
              </Button>
            </Link>
          </div>
          <Link href="/login" className="md:hidden">
            <Button className="bg-blue-600 hover:bg-blue-500 text-white rounded-full px-5 h-9 text-sm">
              Sign in
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 max-w-7xl mx-auto relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <Badge
              variant="outline"
              className="w-fit border-blue-500/30 text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full text-xs font-medium"
            >
              EchoHire 2.0 is now live <ChevronRight className="inline w-3 h-3 ml-1" />
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
              Master your tech career with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                AI precision.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-lg">
              The platform to optimize your LinkedIn, master mock interviews,
              and tailor your resume with real-time AI feedback.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link href="/login">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-full px-8 h-12 text-base shadow-[0_0_20px_rgba(37,99,235,0.3)]"
                >
                  Start for free
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-700 hover:bg-gray-800 text-gray-200 bg-transparent rounded-full px-8 h-12 text-base"
                >
                  View demo
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-4 mt-8 text-sm text-gray-500">
              <div className="flex -space-x-2">
                <img
                  src="/images/avatar-1.png"
                  alt="User"
                  className="w-8 h-8 rounded-full border-2 border-[#0B1120] object-cover"
                />
                <img
                  src="/images/avatar-2.png"
                  alt="User"
                  className="w-8 h-8 rounded-full border-2 border-[#0B1120] object-cover"
                />
                <div className="w-8 h-8 rounded-full border-2 border-[#0B1120] bg-gray-800 flex items-center justify-center text-xs">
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
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent mix-blend-overlay z-10" />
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
      <section id="features" className="py-20 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Everything you need to land the offer
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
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
                <Card className="bg-white/[0.03] border-white/10 hover:bg-white/[0.06] transition-colors h-full">
                  <CardContent className="p-6">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center mb-4">
                      <f.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-2">
                      {f.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 border-t border-white/10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Simple, transparent pricing
            </h2>
            <p className="text-gray-400 text-lg">
              Invest in your career. Upgrade your toolset.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            {/* Starter */}
            <Card className="bg-[#111827] border-white/10 text-white shadow-none">
              <CardContent className="p-8">
                <h3 className="text-xl font-medium text-gray-300 mb-2">Starter</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold">$49</span>
                  <span className="text-gray-500">/month</span>
                </div>
                <ul className="space-y-4 mb-8 text-gray-400 text-sm">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-500" /> 5 Mock Interviews/mo
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-500" /> Basic Resume Analysis
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-500" /> Standard AI Models
                  </li>
                </ul>
                <Link href="/login">
                  <Button className="w-full bg-white/10 hover:bg-white/20 text-white border-none">
                    Choose Starter
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Pro */}
            <motion.div whileHover={{ y: -5 }} className="relative">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-xl blur-md opacity-50" />
              <Card className="bg-[#0B1120] border-blue-500/50 text-white relative z-10 scale-105 shadow-2xl">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-400" />
                <CardContent className="p-8">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                      Pro
                    </h3>
                    <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                      Recommended
                    </Badge>
                  </div>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-5xl font-bold">$99</span>
                    <span className="text-gray-500">/month</span>
                  </div>
                  <ul className="space-y-4 mb-8 text-gray-300 text-sm">
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-400" /> Unlimited Mock Interviews
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-400" /> Advanced Resume Analysis
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-400" /> LinkedIn Optimization
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-400" /> GPT-4o & Claude 3.5 Models
                    </li>
                  </ul>
                  <Link href="/login">
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] border-none h-12">
                      Get Pro
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Team */}
            <Card className="bg-[#111827] border-white/10 text-white shadow-none">
              <CardContent className="p-8">
                <h3 className="text-xl font-medium text-gray-300 mb-2">Team</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold">$79</span>
                  <span className="text-gray-500">/user/mo</span>
                </div>
                <ul className="space-y-4 mb-8 text-gray-400 text-sm">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-500" /> Everything in Pro
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-500" /> Admin Dashboard
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-500" /> Team Analytics
                  </li>
                </ul>
                <Link href="/login">
                  <Button className="w-full bg-white/10 hover:bg-white/20 text-white border-none">
                    Contact Sales
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Ready to land your next role?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Sign in and explore the dashboard, mock interview studio, LinkedIn
            optimizer, and resume analyzer.
          </p>
          <Link href="/login">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-full px-8 h-12 text-base shadow-[0_0_20px_rgba(37,99,235,0.3)]"
            >
              Get started — it's free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} EchoHire AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
