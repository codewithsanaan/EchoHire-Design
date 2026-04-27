import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  CheckCircle2,
  Upload,
  Download,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { AppLayout } from "@/components/AppLayout";

export default function Resume() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [exporting, setExporting] = useState(false);

  const handleUploadClick = () => fileInputRef.current?.click();

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Error prevention with helpful recovery (heuristic 5, 9)
    const allowed = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!allowed.includes(file.type)) {
      toast({
        variant: "destructive",
        title: "Unsupported file type",
        description: "Please upload a PDF or Word document (.pdf, .doc, .docx).",
      });
      e.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast({
        variant: "destructive",
        title: "File too large",
        description: "Resumes must be under 5 MB. Try compressing your PDF.",
      });
      e.target.value = "";
      return;
    }

    toast({
      title: `Uploaded ${file.name}`,
      description: "Re-analyzing your resume against the target role...",
    });
    e.target.value = "";
  };

  const handleExport = async () => {
    setExporting(true);
    await new Promise((r) => setTimeout(r, 800));
    setExporting(false);
    toast({
      title: "Resume exported",
      description: "Your PDF download will begin shortly.",
    });
  };

  return (
    <AppLayout
      title="Resume Analysis"
      subtitle="Senior Frontend Engineer at Vercel · Match score updated 2 min ago"
      actions={
        <>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={handleFile}
          />
          <Button
            type="button"
            variant="outline"
            className="gap-2"
            onClick={handleUploadClick}
          >
            <Upload className="w-4 h-4" /> Upload new
          </Button>
          <Button
            type="button"
            disabled={exporting}
            onClick={handleExport}
            className="bg-[#769FCD] hover:bg-[#5e87b8] text-white gap-2"
          >
            {exporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Exporting...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" /> Export PDF
              </>
            )}
          </Button>
        </>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid lg:grid-cols-5 gap-5"
      >
        {/* Resume Document */}
        <Card className="lg:col-span-3 shadow-sm border-gray-200 overflow-hidden">
          <CardContent className="p-8 bg-gray-100 flex items-start justify-center min-h-[700px]">
            <div className="bg-white w-full max-w-[520px] shadow-lg rounded-sm p-10 border border-gray-200">
              <div className="text-center border-b border-gray-300 pb-4 mb-5">
                <h1 className="text-2xl font-serif font-bold text-gray-900 tracking-wide">
                  ALEX JOHNSON
                </h1>
                <p className="text-xs text-gray-600 mt-1">
                  alex@example.com · San Francisco, CA · github.com/alexj
                </p>
              </div>

              <div className="mb-5">
                <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-2 border-b border-gray-200 pb-1">
                  Experience
                </h2>

                <div className="mb-3">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-sm font-semibold text-gray-900">
                      Software Engineer — TechCorp
                    </h3>
                    <span className="text-xs text-gray-600">2020 - Present</span>
                  </div>
                  <ul className="list-disc pl-4 text-xs text-gray-700 space-y-1.5">
                    <li>
                      <span className="bg-[#D6E6F2]/70 px-1 rounded">
                        Spearheaded migration of legacy monolith to React/Next.js
                        micro-frontends, improving LCP by 45%.
                      </span>
                    </li>
                    <li>
                      Developed a reusable UI component library used by 4 product
                      teams.
                    </li>
                    <li>
                      <span className="border-b-2 border-dashed border-[#769FCD]">
                        Worked on the backend API using Node.js and Express.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="mb-3">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-sm font-semibold text-gray-900">
                      Junior Developer — StartupHub
                    </h3>
                    <span className="text-xs text-gray-600">2018 - 2020</span>
                  </div>
                  <ul className="list-disc pl-4 text-xs text-gray-700 space-y-1.5">
                    <li>Built customer dashboards in React for B2B clients.</li>
                    <li>
                      Implemented design system tokens that reduced design-to-dev
                      handoff time.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mb-5">
                <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-2 border-b border-gray-200 pb-1">
                  Education
                </h2>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-sm font-semibold text-gray-900">
                    B.S. Computer Science — UC Berkeley
                  </h3>
                  <span className="text-xs text-gray-600">2014 - 2018</span>
                </div>
              </div>

              <div>
                <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-2 border-b border-gray-200 pb-1">
                  Skills
                </h2>
                <p className="text-xs text-gray-700 leading-relaxed">
                  <span className="font-semibold">Frontend:</span> React, TypeScript,
                  Next.js, Tailwind CSS, Redux
                  <br />
                  <span className="font-semibold">Backend:</span> Node.js, Express,
                  PostgreSQL
                  <br />
                  <span className="font-semibold">Tools:</span> Git, Docker, AWS,
                  CI/CD
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Panel */}
        <Card className="lg:col-span-2 shadow-sm border-gray-200">
          <CardContent className="p-6 flex flex-col gap-5">
            <div>
              <h3 className="text-lg font-bold tracking-tight">Analysis & Insights</h3>
              <p className="text-xs text-gray-500 mt-1">
                Tailored to: Senior Frontend Engineer · Vercel
              </p>
            </div>

            <div className="flex items-center gap-5 p-5 bg-gradient-to-br from-[#D6E6F2]/40 to-[#B9D7EA]/40 rounded-xl border border-[#D6E6F2]">
              <div className="relative w-24 h-24 shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    className="text-gray-200 stroke-current"
                    strokeWidth="8"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                  />
                  <circle
                    className="text-[#769FCD] stroke-current drop-shadow-[0_0_8px_rgba(118,159,205,0.45)]"
                    strokeWidth="8"
                    strokeLinecap="round"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    strokeDasharray="251.2"
                    strokeDashoffset="30.14"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-gray-900">
                    88<span className="text-sm">%</span>
                  </span>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Strong Match</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Your resume aligns well with the role, but a few targeted edits
                  will push you over 95%.
                </p>
              </div>
            </div>

            <div>
              <h5 className="flex items-center gap-2 text-sm font-semibold text-[#5e87b8] mb-3">
                <CheckCircle2 className="w-4 h-4" /> Strengths
              </h5>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex gap-2">
                  <div className="w-1 h-1 rounded-full bg-gray-400 mt-2 shrink-0" />
                  Excellent use of quantifiable metrics (45% LCP improvement).
                </li>
                <li className="flex gap-2">
                  <div className="w-1 h-1 rounded-full bg-gray-400 mt-2 shrink-0" />
                  Strong alignment with required tech stack (React, Next.js).
                </li>
                <li className="flex gap-2">
                  <div className="w-1 h-1 rounded-full bg-gray-400 mt-2 shrink-0" />
                  Clean, scannable structure with clear hierarchy.
                </li>
              </ul>
            </div>

            <div>
              <h5 className="flex items-center gap-2 text-sm font-semibold text-[#5e87b8] mb-3">
                <AlertCircle className="w-4 h-4" /> Action Items
              </h5>
              <div className="bg-[#D6E6F2]/60 p-4 rounded-lg border border-[#B9D7EA] text-sm">
                <span className="font-medium text-[#5e87b8] block mb-1">
                  Vague bullet point detected
                </span>
                <p className="text-gray-700 mb-2">
                  "Worked on the backend API..." is weak.
                </p>
                <p className="text-gray-900">
                  <span className="font-medium">Try instead:</span> "Architected
                  RESTful APIs in Node.js to support 50k+ daily active users."
                </p>
              </div>
            </div>

            <div>
              <h5 className="text-sm font-semibold text-gray-900 mb-3">
                Missing Keywords
              </h5>
              <div className="flex flex-wrap gap-2">
                {["GraphQL", "WebSockets", "Jest", "Edge Functions", "RSC"].map(
                  (kw) => (
                    <Badge
                      key={kw}
                      variant="secondary"
                      className="bg-[#D6E6F2] text-[#5e87b8] border-[#B9D7EA] hover:bg-[#D6E6F2]"
                    >
                      {kw}
                    </Badge>
                  )
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AppLayout>
  );
}
