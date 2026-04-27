import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { 
  CheckCircle2, ChevronRight, BarChart3, MessageSquare, 
  FileText, Linkedin, Settings, HelpCircle, User, Star,
  TrendingUp, Award, Zap, BrainCircuit, Mic, Send
} from "lucide-react";

// Components
const BrowserFrame = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`rounded-xl border bg-white shadow-2xl overflow-hidden flex flex-col ${className}`}>
    <div className="h-10 bg-gray-100 border-b flex items-center px-4 gap-2">
      <div className="flex gap-2">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
      </div>
      <div className="mx-auto bg-white border rounded-md h-6 px-3 flex items-center text-[10px] text-gray-500 w-1/2 justify-center shadow-sm">
        app.echohire.ai
      </div>
    </div>
    <div className="flex-1 flex overflow-hidden">
      {children}
    </div>
  </div>
);

const SidebarNav = () => (
  <div className="w-64 border-r bg-gray-50 flex flex-col hidden md:flex shrink-0">
    <div className="p-6 border-b">
      <div className="flex items-center gap-2 font-bold text-xl text-gray-900 tracking-tight">
        <div className="w-6 h-6 rounded bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center">
          <BrainCircuit className="w-4 h-4 text-white" />
        </div>
        EchoHire
      </div>
    </div>
    <div className="p-4 flex-1 flex flex-col gap-1">
      {[
        { icon: BarChart3, label: "Dashboard", active: true },
        { icon: Star, label: "Interview Progress" },
        { icon: MessageSquare, label: "Mock Interviews" },
        { icon: FileText, label: "Resume Analysis" },
        { icon: Linkedin, label: "LinkedIn Optimizer" },
      ].map((item, i) => (
        <button key={i} className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${item.active ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-100"}`}>
          <item.icon className="w-4 h-4" />
          {item.label}
        </button>
      ))}
    </div>
    <div className="p-4 border-t flex flex-col gap-1">
      <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100">
        <Settings className="w-4 h-4" /> Settings
      </button>
      <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100">
        <HelpCircle className="w-4 h-4" /> Help & Support
      </button>
    </div>
  </div>
);

// Mock Data
const chartData = [
  { name: 'Week 1', score: 65 },
  { name: 'Week 2', score: 68 },
  { name: 'Week 3', score: 75 },
  { name: 'Week 4', score: 82 },
  { name: 'Week 5', score: 88 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B1120] text-white selection:bg-blue-500/30">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0B1120]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-6 h-6 rounded bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center">
              <BrainCircuit className="w-4 h-4 text-white" />
            </div>
            EchoHire
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#login" className="hover:text-white transition-colors">Log in</a>
            <Button className="bg-blue-600 hover:bg-blue-500 text-white rounded-full px-6">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <Badge variant="outline" className="w-fit border-blue-500/30 text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full text-xs font-medium">
              EchoHire 2.0 is now live <ChevronRight className="inline w-3 h-3 ml-1" />
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
              Master your tech career with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">AI precision.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-lg">
              The ultimate platform to optimize your LinkedIn, master mock interviews, and perfectly tailor your resume with real-time AI feedback.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-full px-8 h-12 text-base shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                Start for free
              </Button>
              <Button size="lg" variant="outline" className="border-gray-700 hover:bg-gray-800 text-gray-200 bg-transparent rounded-full px-8 h-12 text-base">
                View demo
              </Button>
            </div>
            <div className="flex items-center gap-4 mt-8 text-sm text-gray-500">
              <div className="flex -space-x-2">
                <img src="/images/avatar-1.png" alt="User" className="w-8 h-8 rounded-full border-2 border-[#0B1120] object-cover" />
                <div className="w-8 h-8 rounded-full border-2 border-[#0B1120] bg-gray-800 flex items-center justify-center text-xs">+2k</div>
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
              <img src="/images/hero-ai.png" alt="AI Brain Visual" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Dashboard Analytics Mockup */}
      <section id="features" className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Command Center for Your Career</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Track your skill progression, interview readiness, and application match rates in one centralized dashboard.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <BrowserFrame className="h-[600px] text-gray-900">
              <SidebarNav />
              <div className="flex-1 bg-white p-8 overflow-y-auto">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold tracking-tight">Good morning, Alex</h3>
                  <p className="text-gray-500">Here's your career progress overview.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <Card className="shadow-sm border-gray-200">
                    <CardContent className="p-6 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                        <Award className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Interview Score</p>
                        <div className="flex items-baseline gap-2">
                          <h4 className="text-3xl font-bold tracking-tight">82</h4>
                          <span className="text-sm text-gray-500">/ 100</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm border-gray-200">
                    <CardContent className="p-6 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                        <Zap className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">AI Match Rate</p>
                        <div className="flex items-baseline gap-2">
                          <h4 className="text-3xl font-bold tracking-tight">92</h4>
                          <span className="text-sm text-gray-500">% avg</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="md:col-span-2 shadow-sm border-gray-200">
                    <CardContent className="p-6">
                      <h4 className="font-semibold mb-6">Interview Progress</h4>
                      <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dx={-10} domain={[0, 100]} />
                            <RechartsTooltip 
                              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="shadow-sm border-gray-200">
                    <CardContent className="p-6">
                      <h4 className="font-semibold mb-6">Skill Insights</h4>
                      <div className="space-y-6">
                        {[
                          { name: "Technical Knowledge", val: 85 },
                          { name: "Problem Solving", val: 78 },
                          { name: "Communication", val: 92 },
                          { name: "System Design", val: 65 },
                        ].map((skill, i) => (
                          <div key={i}>
                            <div className="flex justify-between text-sm mb-2">
                              <span className="font-medium text-gray-700">{skill.name}</span>
                              <span className="text-gray-500">{skill.val}%</span>
                            </div>
                            <Progress value={skill.val} className="h-2 bg-gray-100" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </BrowserFrame>
          </motion.div>
        </div>
      </section>

      {/* 5. Interview / Chat UI Mockup */}
      <section className="py-24 px-6 bg-white/5 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Hyper-Realistic Mock Interviews</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Practice technical and behavioral questions with an adaptive AI interviewer that gives real-time, actionable feedback.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <BrowserFrame className="h-[600px] text-gray-900 bg-gray-50">
              <div className="flex h-full">
                {/* Left Video Panel */}
                <div className="w-1/3 bg-black relative flex flex-col p-4 border-r border-gray-200 shrink-0">
                  <div className="flex-1 rounded-lg overflow-hidden relative border border-white/10 bg-gray-900">
                    <img src="/images/avatar-1.png" alt="Candidate" className="w-full h-full object-cover opacity-80" />
                    <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur text-white text-xs px-3 py-1 rounded-md">
                      Alex (You)
                    </div>
                  </div>
                  
                  {/* AI Interviewer Bubble */}
                  <div className="absolute top-8 right-8 w-24 h-32 rounded-lg overflow-hidden border-2 border-blue-500 shadow-xl bg-gray-800">
                    <img src="/images/avatar-2.png" alt="Interviewer" className="w-full h-full object-cover" />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-1">
                      <p className="text-[10px] text-white text-center font-medium">Echo (AI)</p>
                    </div>
                  </div>

                  <div className="h-16 mt-4 flex items-center justify-center gap-4">
                    <Button variant="outline" size="icon" className="rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20">
                      <Mic className="w-4 h-4" />
                    </Button>
                    <Button variant="destructive" className="rounded-full px-6 font-medium">
                      End Interview
                    </Button>
                  </div>
                </div>

                {/* Right Chat Interface */}
                <div className="flex-1 flex flex-col bg-white">
                  <div className="p-4 border-b bg-white flex items-center justify-between shrink-0">
                    <div>
                      <h4 className="font-semibold text-gray-900">Senior Frontend Engineer</h4>
                      <p className="text-xs text-gray-500">System Design & Architecture</p>
                    </div>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      Question 3 of 5
                    </Badge>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                    <div className="flex gap-4 max-w-[85%]">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                        <BrainCircuit className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="bg-gray-100 rounded-2xl rounded-tl-sm p-4 text-sm text-gray-800">
                        <p>Great explanation of the component lifecycle. Now, let's talk about performance.</p>
                        <p className="mt-2 font-medium">How would you optimize a large list of 10,000 items in React to ensure smooth scrolling?</p>
                        <span className="text-[10px] text-gray-400 block mt-2">10:24 AM</span>
                      </div>
                    </div>

                    <div className="flex gap-4 max-w-[85%] self-end flex-row-reverse">
                      <img src="/images/avatar-1.png" alt="Candidate" className="w-8 h-8 rounded-full border object-cover shrink-0" />
                      <div className="bg-blue-600 text-white rounded-2xl rounded-tr-sm p-4 text-sm">
                        <p>I would use a technique called windowing or virtualization. Instead of rendering all 10,000 DOM nodes, I'd use a library like react-window or react-virtuoso to only render the items currently visible in the viewport, plus a small buffer.</p>
                        <span className="text-[10px] text-blue-200 block mt-2">10:25 AM</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t bg-gray-50 shrink-0">
                    <div className="relative flex items-center">
                      <Input 
                        placeholder="Type your response or use voice..." 
                        className="pr-12 bg-white"
                        readOnly
                      />
                      <Button size="icon" className="absolute right-1 w-8 h-8 rounded-md bg-blue-600 hover:bg-blue-700">
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </BrowserFrame>
          </motion.div>
        </div>
      </section>

      {/* 6. LinkedIn Optimization Mockup */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">LinkedIn Profile Optimization</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Stand out to recruiters. Our AI rewrites your headline, summary, and experience to rank higher in LinkedIn search results.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <BrowserFrame className="h-[650px] text-gray-900 bg-gray-100">
              <div className="flex h-full">
                <SidebarNav />
                <div className="flex-1 p-8 overflow-y-auto">
                  <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-2xl font-bold tracking-tight">Profile Analysis</h3>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
                      Apply Changes to LinkedIn
                    </Button>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-8 mb-8">
                    {/* Current Profile */}
                    <Card className="shadow-sm border-gray-200 opacity-70">
                      <CardContent className="p-0">
                        <div className="h-24 bg-gray-200 rounded-t-xl" />
                        <div className="px-6 pb-6 relative">
                          <div className="w-20 h-20 rounded-full border-4 border-white bg-white -mt-10 mb-3 overflow-hidden">
                            <img src="/images/avatar-1.png" alt="Profile" className="w-full h-full object-cover grayscale" />
                          </div>
                          <Badge variant="secondary" className="absolute top-4 right-6 bg-gray-100 text-gray-600">Current</Badge>
                          <h4 className="text-xl font-bold">Alex Johnson</h4>
                          <p className="text-gray-600 mt-1">Software Engineer at TechCorp</p>
                          <p className="text-sm text-gray-500 mt-2">San Francisco, CA</p>
                          <Separator className="my-4" />
                          <h5 className="font-semibold mb-2">About</h5>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            I am a software engineer with 4 years of experience building web applications using React and Node.js. I like solving hard problems and working on teams.
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Optimized Profile */}
                    <Card className="shadow-md border-blue-200 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-cyan-400" />
                      <CardContent className="p-0">
                        <div className="h-24 bg-gradient-to-r from-blue-600 to-blue-800 rounded-t-xl relative overflow-hidden">
                          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                        </div>
                        <div className="px-6 pb-6 relative">
                          <div className="w-20 h-20 rounded-full border-4 border-white bg-white -mt-10 mb-3 overflow-hidden shadow-sm">
                            <img src="/images/avatar-1.png" alt="Profile" className="w-full h-full object-cover" />
                          </div>
                          <Badge className="absolute top-4 right-6 bg-blue-100 text-blue-700 hover:bg-blue-100 border-none shadow-none">
                            <SparklesIcon className="w-3 h-3 mr-1" /> AI Optimized
                          </Badge>
                          <h4 className="text-xl font-bold">Alex Johnson</h4>
                          <p className="text-gray-900 font-medium mt-1">Senior Frontend Engineer | React & Next.js Expert | Building Scalable Web Architecture</p>
                          <p className="text-sm text-gray-500 mt-2">San Francisco, CA</p>
                          <Separator className="my-4" />
                          <h5 className="font-semibold mb-2">About</h5>
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Product-minded Frontend Engineer with 4+ years specializing in React ecosystem. Proven track record of architecting scalable UI systems that reduce load times by 40% and improve developer velocity. Passionate about web performance, accessible design, and driving technical excellence.
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="shadow-sm border-gray-200">
                    <CardContent className="p-6">
                      <h4 className="font-semibold mb-4 text-gray-900">Why these changes?</h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {[
                          "Added high-value keywords (React, Next.js, Architecture) for recruiter search ranking.",
                          "Transformed generic headline into a value-driven proposition.",
                          "Quantified achievements ('reduce load times by 40%') in the summary.",
                          "Shifted tone from passive to active, confident professional voice."
                        ].map((item, i) => (
                          <div key={i} className="flex gap-3 text-sm text-gray-600 bg-green-50/50 p-3 rounded-lg border border-green-100">
                            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                            <p>{item}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </BrowserFrame>
          </motion.div>
        </div>
      </section>

      {/* 7. Resume Analysis Section */}
      <section className="py-24 px-6 bg-white/5 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Precision Resume Targeting</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Upload your resume and a job description. We score the match and tell you exactly what bullet points to tweak.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <BrowserFrame className="h-[650px] text-gray-900 bg-gray-50">
              <div className="flex h-full flex-col md:flex-row">
                
                {/* Document Mockup */}
                <div className="flex-1 p-8 bg-gray-100 flex items-center justify-center border-r border-gray-200 overflow-y-auto">
                  <div className="bg-white w-full max-w-[450px] min-h-[550px] shadow-lg rounded-sm p-8 border border-gray-200">
                    <div className="text-center border-b border-gray-300 pb-4 mb-4">
                      <h1 className="text-2xl font-serif font-bold text-gray-900 tracking-wide">ALEX JOHNSON</h1>
                      <p className="text-xs text-gray-600 mt-1">alex@example.com | San Francisco, CA | github.com/alexj</p>
                    </div>
                    
                    <div className="mb-4">
                      <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-2 border-b border-gray-200 pb-1">Experience</h2>
                      
                      <div className="mb-3">
                        <div className="flex justify-between items-baseline mb-1">
                          <h3 className="text-sm font-semibold text-gray-900">Software Engineer — TechCorp</h3>
                          <span className="text-xs text-gray-600">2020 - Present</span>
                        </div>
                        <ul className="list-disc pl-4 text-xs text-gray-700 space-y-1">
                          <li className="relative">
                            <span className="bg-green-100 bg-opacity-50 absolute -inset-1 rounded"></span>
                            <span className="relative">Spearheaded the migration of legacy monolith to React/Next.js micro-frontends, improving LCP by 45%.</span>
                          </li>
                          <li>Developed highly reusable UI component library utilized by 4 separate product teams.</li>
                          <li className="relative">
                            <span className="border-b-2 border-dashed border-red-300">Worked on the backend API using Node.js and Express.</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-2 border-b border-gray-200 pb-1">Skills</h2>
                      <p className="text-xs text-gray-700">
                        <span className="font-semibold">Frontend:</span> React, TypeScript, Next.js, Tailwind CSS, Redux <br/>
                        <span className="font-semibold">Backend:</span> Node.js, Express, PostgreSQL <br/>
                        <span className="font-semibold">Tools:</span> Git, Docker, AWS, CI/CD
                      </p>
                    </div>
                  </div>
                </div>

                {/* Analysis Panel */}
                <div className="w-full md:w-[400px] bg-white p-6 flex flex-col shrink-0">
                  <h3 className="text-xl font-bold tracking-tight mb-6">Analysis & Insights</h3>
                  
                  <div className="flex items-center gap-6 mb-8 p-4 bg-gray-50 rounded-xl border border-gray-100">
                    {/* SVG Circular Progress */}
                    <div className="relative w-24 h-24 shrink-0">
                      <svg className="w-full h-full" viewBox="0 0 100 100">
                        <circle className="text-gray-200 stroke-current" strokeWidth="8" cx="50" cy="50" r="40" fill="transparent"></circle>
                        <circle className="text-blue-600 stroke-current drop-shadow-[0_0_8px_rgba(37,99,235,0.4)]" strokeWidth="8" strokeLinecap="round" cx="50" cy="50" r="40" fill="transparent" strokeDasharray="251.2" strokeDashoffset="30.14" transform="rotate(-90 50 50)"></circle>
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold text-gray-900">88<span className="text-sm">%</span></span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Strong Match</h4>
                      <p className="text-sm text-gray-500 mt-1">Your resume aligns well with the Senior Frontend Engineer role, but needs minor tweaks.</p>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto">
                    <div className="space-y-6">
                      <div>
                        <h5 className="flex items-center gap-2 text-sm font-semibold text-green-700 mb-3">
                          <CheckCircle2 className="w-4 h-4" /> Strengths
                        </h5>
                        <ul className="text-sm text-gray-600 space-y-2">
                          <li className="flex gap-2"><div className="w-1 h-1 rounded-full bg-gray-400 mt-2" /> Excellent use of quantifiable metrics (45% LCP improvement).</li>
                          <li className="flex gap-2"><div className="w-1 h-1 rounded-full bg-gray-400 mt-2" /> Strong alignment with required tech stack (React, Next.js).</li>
                        </ul>
                      </div>

                      <div>
                        <h5 className="flex items-center gap-2 text-sm font-semibold text-red-600 mb-3">
                          <span className="flex items-center justify-center w-4 h-4 rounded-full bg-red-100 text-red-600 font-bold text-[10px]">!</span>
                          Action Items
                        </h5>
                        <ul className="text-sm text-gray-600 space-y-3">
                          <li className="bg-red-50 p-3 rounded-md border border-red-100">
                            <span className="font-medium text-red-800 block mb-1">Vague bullet point detected</span>
                            "Worked on the backend API..." is weak. <br/>
                            <span className="text-gray-800 font-medium mt-1 block">Try instead:</span> "Architected RESTful APIs using Node.js to support 50k+ daily active users."
                          </li>
                        </ul>
                      </div>

                      <div>
                        <h5 className="text-sm font-semibold text-gray-900 mb-3">Missing Keywords</h5>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="secondary" className="bg-amber-50 text-amber-700 border-amber-200">GraphQL</Badge>
                          <Badge variant="secondary" className="bg-amber-50 text-amber-700 border-amber-200">WebSockets</Badge>
                          <Badge variant="secondary" className="bg-amber-50 text-amber-700 border-amber-200">Jest</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </BrowserFrame>
          </motion.div>
        </div>
      </section>

      {/* 2. Pricing Section */}
      <section id="pricing" className="py-24 px-6 border-t border-white/10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Simple, transparent pricing</h2>
            <p className="text-gray-400 text-lg">Invest in your career. Upgrade your toolset.</p>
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
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-500" /> 5 Mock Interviews/mo</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Basic Resume Analysis</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Standard AI Models</li>
                </ul>
                <Button className="w-full bg-white/10 hover:bg-white/20 text-white border-none">Choose Starter</Button>
              </CardContent>
            </Card>

            {/* Pro - Emphasized */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-xl blur-md opacity-50"></div>
              <Card className="bg-[#0B1120] border-blue-500/50 text-white relative z-10 scale-105 shadow-2xl">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-400"></div>
                <CardContent className="p-8">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Pro</h3>
                    <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">Recommended</Badge>
                  </div>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-5xl font-bold">$99</span>
                    <span className="text-gray-500">/month</span>
                  </div>
                  <ul className="space-y-4 mb-8 text-gray-300 text-sm">
                    <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-400" /> Unlimited Mock Interviews</li>
                    <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-400" /> Advanced Resume Analysis</li>
                    <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-400" /> LinkedIn Optimization</li>
                    <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-400" /> GPT-4o & Claude 3.5 Models</li>
                  </ul>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] border-none h-12">
                    Get Pro
                  </Button>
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
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Everything in Pro</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Admin Dashboard</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-500" /> Team Analytics</li>
                </ul>
                <Button className="w-full bg-white/10 hover:bg-white/20 text-white border-none">Contact Sales</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Authentication Section */}
      <section id="login" className="border-t border-white/10">
        <div className="grid lg:grid-cols-2 min-h-[800px]">
          {/* Left: Image Split */}
          <div className="hidden lg:block relative bg-black overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-[#0B1120] z-10 mix-blend-multiply" />
            <img src="/images/auth-bg.png" alt="Futuristic Tech" className="absolute inset-0 w-full h-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] to-transparent z-20" />
            
            <div className="absolute bottom-20 left-12 z-30 max-w-md">
              <div className="w-12 h-12 rounded bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center mb-6">
                <BrainCircuit className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4 leading-tight">Elevate your career trajectory.</h2>
              <p className="text-blue-100/80">Join thousands of tech professionals using EchoHire to land their dream roles at top-tier companies.</p>
            </div>
          </div>

          {/* Right: Login Form */}
          <div className="bg-[#0B1120] flex items-center justify-center p-6 lg:p-12 relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03]" />
            
            <Card className="w-full max-w-md bg-white border-white text-gray-900 shadow-2xl relative z-10">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold tracking-tight text-gray-900">Welcome back!</h2>
                  <p className="text-sm text-gray-500 mt-2">Log in to continue your career journey.</p>
                </div>

                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email</label>
                    <Input type="email" placeholder="name@example.com" className="bg-gray-50 border-gray-200 focus:bg-white" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">Password</label>
                      <a href="#" className="text-xs text-blue-600 hover:text-blue-700 font-medium">Forgot password?</a>
                    </div>
                    <Input type="password" placeholder="••••••••" className="bg-gray-50 border-gray-200 focus:bg-white" />
                  </div>

                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 text-base shadow-sm">
                    Log in to EchoHire
                  </Button>
                </form>

                <div className="mt-6 flex items-center gap-3">
                  <div className="flex-1 h-px bg-gray-200" />
                  <span className="text-xs text-gray-500 uppercase font-medium tracking-wider">Or continue with</span>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <Button variant="outline" className="border-gray-200 bg-white hover:bg-gray-50 text-gray-700">
                    Google
                  </Button>
                  <Button variant="outline" className="border-gray-200 bg-white hover:bg-gray-50 text-gray-700">
                    GitHub
                  </Button>
                </div>
                
                <p className="text-center text-sm text-gray-600 mt-8">
                  Don't have an account? <a href="#" className="font-semibold text-blue-600 hover:text-blue-700">Sign up</a>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} EchoHire AI. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Icon helper since lucide doesn't have an exact "Sparkles" built-in under that exact name sometimes or we use a custom one
function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
  )
}
