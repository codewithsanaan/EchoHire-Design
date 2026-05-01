import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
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
  BrainCircuit,
  Mic,
  MicOff,
  Send,
  Video,
  VideoOff,
  PhoneOff,
  Settings,
  Clock,
  Loader2,
} from "lucide-react";
import { AppLayout } from "@/components/AppLayout";

type Msg = {
  from: "ai" | "me";
  text: string;
  time: string;
  typing?: boolean;
};

const AI_FOLLOWUPS = [
  "Interesting approach. How would you handle the edge case where items have variable and unpredictable heights?",
  "Good point. Can you walk me through how you'd architect the state management layer for a large-scale React app with 50+ routes?",
  "Nice. Now consider a scenario where you need to share real-time state between browser tabs — what pattern would you use?",
  "That makes sense. How do you decide between server-side rendering and client-side rendering for a content-heavy dashboard?",
  "Solid. Let's talk performance budgets — how do you measure and enforce Core Web Vitals in a CI pipeline?",
];

let aiResponseIndex = 0;

function typewriter(
  full: string,
  onUpdate: (partial: string) => void,
  onDone: () => void,
) {
  let i = 0;
  const id = setInterval(() => {
    i++;
    onUpdate(full.slice(0, i));
    if (i >= full.length) {
      clearInterval(id);
      onDone();
    }
  }, 18);
  return () => clearInterval(id);
}

const initialMessages: Msg[] = [
  {
    from: "ai",
    text:
      "Welcome Alex. Today we'll cover system design and frontend architecture for a senior role. Let's start with a warm-up question.",
    time: "10:20 AM",
  },
  {
    from: "ai",
    text:
      "How would you optimize a large list of 10,000 items in React to ensure smooth scrolling?",
    time: "10:24 AM",
  },
  {
    from: "me",
    text:
      "I'd use windowing or virtualization. Instead of rendering all 10,000 DOM nodes, I'd use react-window or react-virtuoso to only render items currently in the viewport plus a small buffer.",
    time: "10:25 AM",
  },
  {
    from: "ai",
    text:
      "Great answer. Now let's go deeper — how would you handle dynamic row heights with virtualization?",
    time: "10:26 AM",
  },
];

export default function Interview() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [messages, setMessages] = useState<Msg[]>(initialMessages);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || sending) return;
    const text = input.trim();
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { from: "me", text, time: now }]);
    setInput("");
    setSending(true);
    setIsThinking(true);

    const delay = 900 + Math.random() * 700;
    setTimeout(() => {
      setIsThinking(false);
      const response = AI_FOLLOWUPS[aiResponseIndex % AI_FOLLOWUPS.length];
      aiResponseIndex++;
      const aiTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setMessages((prev) => [...prev, { from: "ai", text: "", time: aiTime, typing: true }]);

      typewriter(
        response,
        (partial) => {
          setMessages((prev) =>
            prev.map((m, i) => (i === prev.length - 1 ? { ...m, text: partial } : m)),
          );
        },
        () => {
          setMessages((prev) =>
            prev.map((m, i) => (i === prev.length - 1 ? { ...m, typing: false } : m)),
          );
          setSending(false);
        },
      );
    }, delay);
  };

  const endInterview = () => {
    toast({
      title: "Interview ended",
      description: "Your transcript and feedback have been saved.",
    });
    setLocation("/dashboard");
  };

  return (
    <AppLayout
      title="Mock Interview"
      subtitle="Senior Frontend Engineer · System Design & Architecture"
      actions={
        <>
          <Badge
            variant="outline"
            className="bg-[#D6E6F2]/50 text-[#5e87b8] border-[#B9D7EA] gap-1"
          >
            <Clock className="w-3 h-3" />
            12:34 elapsed
          </Badge>
          <Badge
            variant="outline"
            className="bg-[#F7FBFC] text-gray-700 border-gray-200"
          >
            Question 3 of 5
          </Badge>
        </>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid lg:grid-cols-5 gap-5 h-[calc(100vh-260px)] min-h-[600px]"
      >
        {/* Video panel */}
        <Card className="lg:col-span-2 shadow-sm border-[#D6E6F2] overflow-hidden flex flex-col bg-[#2c4a6b] relative">
          <div className="flex-1 relative">
            <img
              src="/images/avatar-1.png"
              alt="Your camera feed"
              className={`w-full h-full object-cover transition-opacity ${
                videoOn ? "opacity-90" : "opacity-20"
              }`}
            />
            {!videoOn && (
              <div className="absolute inset-0 flex items-center justify-center text-white/70 text-sm font-medium">
                Camera off
              </div>
            )}
            <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur text-white text-xs px-3 py-1.5 rounded-md font-medium">
              Alex (You){!micOn && " · muted"}
            </div>

            {/* AI Interviewer Bubble */}
            <div className="absolute top-4 right-4 w-28 h-36 rounded-lg overflow-hidden border-2 border-[#769FCD] shadow-2xl bg-[#3a5a7d]">
              <img
                src="/images/avatar-2.png"
                alt="Echo, your AI interviewer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-1.5">
                <p className="text-[10px] text-white text-center font-medium">
                  Echo (AI)
                </p>
              </div>
            </div>

            {/* Live indicator */}
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur px-3 py-1.5 rounded-md">
              <div className="w-2 h-2 rounded-full bg-[#769FCD] animate-pulse" />
              <span className="text-xs text-white font-medium">LIVE</span>
            </div>
          </div>

          <div className="p-4 bg-[#3a5a7d] border-t border-white/10 flex items-center justify-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => setMicOn((v) => !v)}
                  aria-label={micOn ? "Mute microphone" : "Unmute microphone"}
                  aria-pressed={!micOn}
                  className={`rounded-full border-white/20 text-white hover:bg-white/20 w-10 h-10 ${
                    micOn ? "bg-white/10" : "bg-[#5e87b8]/40 border-[#5e87b8]/50"
                  }`}
                >
                  {micOn ? (
                    <Mic className="w-4 h-4" />
                  ) : (
                    <MicOff className="w-4 h-4" />
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {micOn ? "Mute microphone" : "Unmute microphone"}
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => setVideoOn((v) => !v)}
                  aria-label={videoOn ? "Turn off camera" : "Turn on camera"}
                  aria-pressed={!videoOn}
                  className={`rounded-full border-white/20 text-white hover:bg-white/20 w-10 h-10 ${
                    videoOn ? "bg-white/10" : "bg-[#5e87b8]/40 border-[#5e87b8]/50"
                  }`}
                >
                  {videoOn ? (
                    <Video className="w-4 h-4" />
                  ) : (
                    <VideoOff className="w-4 h-4" />
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {videoOn ? "Turn off camera" : "Turn on camera"}
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Audio & video settings"
                  className="rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20 w-10 h-10"
                >
                  <Settings className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Audio & video settings</TooltipContent>
            </Tooltip>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  type="button"
                  className="rounded-full px-5 font-medium bg-[#5e87b8] hover:bg-[#4d77b3] text-white gap-2"
                >
                  <PhoneOff className="w-4 h-4" /> End Interview
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>End this interview?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Your transcript and AI feedback will be saved to your
                    dashboard. You'll exit before completing all 5 questions.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Keep going</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={endInterview}
                    className="bg-[#5e87b8] hover:bg-[#4d77b3]"
                  >
                    End interview
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </Card>

        {/* Chat panel */}
        <Card className="lg:col-span-3 shadow-sm border-gray-200 overflow-hidden flex flex-col bg-white">
          <div className="p-4 border-b flex items-center justify-between shrink-0">
            <div>
              <h4 className="font-semibold text-gray-900">Live Transcript</h4>
              <p className="text-xs text-gray-500">
                Auto-saved · End-to-end encrypted
              </p>
            </div>
            <Badge className="bg-[#D6E6F2]/50 text-[#5e87b8] border-[#B9D7EA] hover:bg-[#D6E6F2]/50">
              Recording
            </Badge>
          </div>

          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5 bg-[#F7FBFC]/50">
            {messages.map((m, i) =>
              m.from === "ai" ? (
                <div key={i} className="flex gap-3 max-w-[85%]">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#769FCD] to-[#B9D7EA] flex items-center justify-center shrink-0">
                    <BrainCircuit className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white border border-[#D6E6F2] rounded-2xl rounded-tl-sm p-4 text-sm text-slate-800 shadow-sm">
                    <p>
                      {m.text}
                      {m.typing && (
                        <span className="inline-block w-0.5 h-3.5 bg-[#769FCD] animate-pulse ml-0.5 align-middle" />
                      )}
                    </p>
                    <span className="text-[10px] text-slate-400 block mt-2">{m.time}</span>
                  </div>
                </div>
              ) : (
                <div
                  key={i}
                  className="flex gap-3 max-w-[85%] self-end flex-row-reverse"
                >
                  <img
                    src="/images/avatar-1.png"
                    alt=""
                    className="w-8 h-8 rounded-full border object-cover shrink-0"
                  />
                  <div className="bg-[#769FCD] text-white rounded-2xl rounded-tr-sm p-4 text-sm shadow-sm">
                    <p>{m.text}</p>
                    <span className="text-[10px] text-[#D6E6F2] block mt-2">
                      {m.time}
                    </span>
                  </div>
                </div>
              )
            )}
            {isThinking && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3 max-w-[85%]"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#769FCD] to-[#B9D7EA] flex items-center justify-center shrink-0">
                  <BrainCircuit className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white border border-[#D6E6F2] rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm flex items-center gap-1.5">
                  {[0, 0.18, 0.36].map((delay) => (
                    <motion.span
                      key={delay}
                      className="w-1.5 h-1.5 rounded-full bg-[#769FCD]"
                      animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={handleSend} className="p-4 border-t bg-white shrink-0">
            <div className="relative flex items-center">
              <Input
                placeholder="Type your response or use voice..."
                aria-label="Your response"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={sending}
                className="pr-12 bg-[#F7FBFC] border-gray-200"
              />
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="submit"
                    size="icon"
                    disabled={!input.trim() || sending}
                    aria-label="Send response"
                    className="absolute right-1 w-8 h-8 rounded-md bg-[#769FCD] hover:bg-[#5e87b8] disabled:opacity-50"
                  >
                    {sending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Send (Enter)</TooltipContent>
              </Tooltip>
            </div>
            <div className="flex items-center justify-between mt-2 text-[11px] text-gray-500">
              <span>Press Enter to send · Shift+Enter for new line</span>
              <span>AI feedback after each answer</span>
            </div>
          </form>
        </Card>
      </motion.div>
    </AppLayout>
  );
}
