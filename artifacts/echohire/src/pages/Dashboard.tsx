import { Link } from "wouter";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Info } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { Award, Zap, TrendingUp, Target, Calendar, ArrowUpRight } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";

const chartData = [
  { name: "Week 1", score: 65, match: 70 },
  { name: "Week 2", score: 68, match: 72 },
  { name: "Week 3", score: 75, match: 80 },
  { name: "Week 4", score: 82, match: 86 },
  { name: "Week 5", score: 88, match: 92 },
];

const skills = [
  { name: "Technical Knowledge", val: 85 },
  { name: "Problem Solving", val: 78 },
  { name: "Communication", val: 92 },
  { name: "System Design", val: 65 },
];

const recentActivity = [
  { title: "Completed mock interview: System Design", time: "2 hours ago", score: 88 },
  { title: "Updated resume for Frontend role", time: "Yesterday", score: 82 },
  { title: "LinkedIn headline optimized", time: "2 days ago", score: 95 },
];

export default function Dashboard() {
  return (
    <AppLayout
      title="Good morning, Alex"
      subtitle="Here's your career progress overview."
      actions={
        <>
          <Button variant="outline" className="gap-2">
            <Calendar className="w-4 h-4" /> This week
          </Button>
          <Link href="/interview">
            <Button className="bg-[#769FCD] hover:bg-[#5e87b8] text-white gap-2">
              New Interview <ArrowUpRight className="w-4 h-4" />
            </Button>
          </Link>
        </>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid md:grid-cols-3 gap-5 mb-6"
      >
        <Card className="shadow-sm border-gray-200">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D6E6F2] flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-[#769FCD]" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
                Interview Score
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      aria-label="What is interview score?"
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    Average AI rating across your last 5 mock interviews — based
                    on clarity, depth, and structure.
                  </TooltipContent>
                </Tooltip>
              </p>
              <div className="flex items-baseline gap-2">
                <h4 className="text-3xl font-bold tracking-tight">82</h4>
                <span className="text-sm text-gray-500">/ 100</span>
                <Badge className="ml-auto bg-[#D6E6F2]/50 text-[#5e87b8] border-[#D6E6F2] hover:bg-[#D6E6F2]/50">
                  +12%
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-gray-200">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#B9D7EA]/40 flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6 text-[#5e87b8]" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500">AI Match Rate</p>
              <div className="flex items-baseline gap-2">
                <h4 className="text-3xl font-bold tracking-tight">92</h4>
                <span className="text-sm text-gray-500">% avg</span>
                <Badge className="ml-auto bg-[#D6E6F2]/50 text-[#5e87b8] border-[#D6E6F2] hover:bg-[#D6E6F2]/50">
                  +6%
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-gray-200">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D6E6F2] flex items-center justify-center shrink-0">
              <Target className="w-6 h-6 text-[#769FCD]" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500">Active Applications</p>
              <div className="flex items-baseline gap-2">
                <h4 className="text-3xl font-bold tracking-tight">14</h4>
                <span className="text-sm text-gray-500">in pipeline</span>
                <Badge className="ml-auto bg-[#D6E6F2]/50 text-[#5e87b8] border-[#D6E6F2] hover:bg-[#D6E6F2]/50">
                  3 new
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <Card className="lg:col-span-2 shadow-sm border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="font-semibold">Interview Progress</h4>
                <p className="text-xs text-gray-500 mt-1">Score & match rate over time</p>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#769FCD]" />
                  Score
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#B9D7EA]" />
                  Match
                </div>
              </div>
            </div>
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#769FCD" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#769FCD" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="matchFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#B9D7EA" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#B9D7EA" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#D6E6F2" />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#5e87b8", fontSize: 12 }}
                    dy={8}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#5e87b8", fontSize: 12 }}
                    dx={-8}
                    domain={[0, 100]}
                  />
                  <RechartsTooltip
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid #D6E6F2",
                      boxShadow: "0 4px 12px -2px rgba(118,159,205,0.18)",
                      fontSize: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#769FCD"
                    strokeWidth={2.5}
                    fill="url(#scoreFill)"
                  />
                  <Area
                    type="monotone"
                    dataKey="match"
                    stroke="#B9D7EA"
                    strokeWidth={2.5}
                    fill="url(#matchFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-gray-200">
          <CardContent className="p-6">
            <h4 className="font-semibold mb-1">Skill Insights</h4>
            <p className="text-xs text-gray-500 mb-6">Based on last 5 interviews</p>
            <div className="space-y-5">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-gray-700">{skill.name}</span>
                    <span className="text-gray-500 font-medium">{skill.val}%</span>
                  </div>
                  <Progress value={skill.val} className="h-2 bg-gray-100" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm border-gray-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold">Recent Activity</h4>
            <Button variant="ghost" size="sm" className="text-[#769FCD] gap-1">
              View all <ArrowUpRight className="w-3 h-3" />
            </Button>
          </div>
          <div className="divide-y divide-gray-100">
            {recentActivity.map((item, i) => (
              <div key={i} className="py-3 flex items-center gap-4">
                <div className="w-9 h-9 rounded-full bg-[#D6E6F2]/50 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4 text-[#769FCD]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.time}</p>
                </div>
                <Badge variant="outline" className="bg-[#F7FBFC] border-gray-200 text-gray-700">
                  Score {item.score}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
