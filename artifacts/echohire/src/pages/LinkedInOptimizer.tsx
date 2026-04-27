import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Eye,
  TrendingUp,
  Loader2,
} from "lucide-react";
import { AppLayout } from "@/components/AppLayout";

const improvements = [
  "Added high-value keywords (React, Next.js, Architecture) for recruiter search ranking.",
  "Transformed generic headline into a value-driven proposition.",
  "Quantified achievements ('reduce load times by 40%') in the summary.",
  "Optimized profile for the 'Senior Frontend Engineer' search intent.",
];

export default function LinkedInOptimizer() {
  const { toast } = useToast();
  const [applying, setApplying] = useState(false);

  const handleApply = async () => {
    setApplying(true);
    await new Promise((r) => setTimeout(r, 900));
    setApplying(false);
    toast({
      title: "Profile updated on LinkedIn",
      description: "Your new headline and summary are live.",
    });
  };

  const handlePreview = () => {
    toast({
      title: "Preview ready",
      description: "Scroll to the AI Optimized card to see the new profile.",
    });
  };

  return (
    <AppLayout
      title="LinkedIn Optimization"
      subtitle="AI-rewritten headline, summary, and experience for higher recruiter visibility."
      actions={
        <>
          <Button
            type="button"
            variant="outline"
            className="gap-2"
            onClick={handlePreview}
          >
            <Eye className="w-4 h-4" /> Preview
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                type="button"
                disabled={applying}
                className="bg-[#769FCD] hover:bg-[#5e87b8] text-white gap-2"
              >
                {applying ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Apply to LinkedIn <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Publish to LinkedIn?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will replace your current headline and About section with
                  the AI-optimized version. You can revert from your version
                  history at any time.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleApply}
                  className="bg-[#769FCD] hover:bg-[#5e87b8]"
                >
                  Yes, publish now
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid md:grid-cols-3 gap-4 mb-6"
      >
        {[
          { label: "Profile views (proj.)", value: "+340%", color: "blue" },
          { label: "Recruiter searches", value: "+180%", color: "cyan" },
          { label: "Keyword density", value: "92/100", color: "violet" },
        ].map((stat) => (
          <Card key={stat.label} className="shadow-sm border-gray-200">
            <CardContent className="p-5 flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 bg-${stat.color}-100`}
              >
                <TrendingUp className={`w-5 h-5 text-${stat.color}-600`} />
              </div>
              <div>
                <p className="text-xs text-gray-500">{stat.label}</p>
                <p className="text-xl font-bold tracking-tight">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Current Profile */}
        <Card className="shadow-sm border-gray-200 opacity-80">
          <CardContent className="p-0">
            <div className="h-24 bg-[#D6E6F2] rounded-t-xl" />
            <div className="px-6 pb-6 relative">
              <div className="w-20 h-20 rounded-full border-4 border-white bg-white -mt-10 mb-3 overflow-hidden">
                <img
                  src="/images/avatar-1.png"
                  alt="Profile"
                  className="w-full h-full object-cover grayscale"
                />
              </div>
              <Badge
                variant="secondary"
                className="absolute top-4 right-6 bg-gray-100 text-gray-600"
              >
                Current
              </Badge>
              <h4 className="text-xl font-bold">Alex Johnson</h4>
              <p className="text-gray-600 mt-1">Software Engineer at TechCorp</p>
              <p className="text-sm text-gray-500 mt-2">San Francisco, CA</p>
              <Separator className="my-4" />
              <h5 className="font-semibold mb-2">About</h5>
              <p className="text-sm text-gray-600 leading-relaxed">
                I am a software engineer with 4 years of experience building web
                applications using React and Node.js. I like solving hard problems
                and working on teams.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Optimized Profile */}
        <Card className="shadow-md border-[#B9D7EA] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#769FCD] to-[#B9D7EA]" />
          <CardContent className="p-0">
            <div className="h-24 bg-gradient-to-r from-[#5e87b8] to-[#4d77b3] rounded-t-xl relative overflow-hidden" />
            <div className="px-6 pb-6 relative">
              <div className="w-20 h-20 rounded-full border-4 border-white bg-white -mt-10 mb-3 overflow-hidden shadow-sm">
                <img
                  src="/images/avatar-1.png"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <Badge className="absolute top-4 right-6 bg-[#D6E6F2] text-[#5e87b8] hover:bg-[#D6E6F2] border-none gap-1">
                <Sparkles className="w-3 h-3" /> AI Optimized
              </Badge>
              <h4 className="text-xl font-bold">Alex Johnson</h4>
              <p className="text-gray-900 font-medium mt-1">
                Senior Frontend Engineer | React & Next.js Expert | Building Scalable Web Architecture
              </p>
              <p className="text-sm text-gray-500 mt-2">San Francisco, CA</p>
              <Separator className="my-4" />
              <h5 className="font-semibold mb-2">About</h5>
              <p className="text-sm text-gray-700 leading-relaxed">
                Product-minded Frontend Engineer with 4+ years specializing in the
                React ecosystem. Proven track record of architecting scalable UI
                systems that reduce load times by 40% and improve developer
                velocity. Passionate about web performance, accessible design, and
                driving technical excellence.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm border-gray-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-semibold text-gray-900">Why these changes?</h4>
              <p className="text-xs text-gray-500 mt-1">
                Each suggestion is grounded in recruiter search behavior data.
              </p>
            </div>
            <Badge variant="outline" className="bg-[#F7FBFC]">
              {improvements.length} suggestions
            </Badge>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {improvements.map((item, i) => (
              <div
                key={i}
                className="flex gap-3 text-sm text-gray-700 bg-[#D6E6F2]/40 p-3 rounded-lg border border-[#D6E6F2]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#769FCD] shrink-0 mt-0.5" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
