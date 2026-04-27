import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  BrainCircuit,
  Mic,
  Send,
  Video,
  PhoneOff,
  Settings,
  Clock,
} from "lucide-react";
import { AppLayout } from "@/components/AppLayout";

type Msg = {
  from: "ai" | "me";
  text: string;
  time: string;
};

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
  const [messages, setMessages] = useState<Msg[]>(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        from: "me",
        text: input.trim(),
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
    setInput("");
  };

  return (
    <AppLayout
      title="Mock Interview"
      subtitle="Senior Frontend Engineer · System Design & Architecture"
      actions={
        <>
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 gap-1">
            <Clock className="w-3 h-3" />
            12:34 elapsed
          </Badge>
          <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
            Question 3 of 5
          </Badge>
        </>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid lg:grid-cols-5 gap-5 h-[calc(100vh-220px)] min-h-[600px]"
      >
        {/* Video panel */}
        <Card className="lg:col-span-2 shadow-sm border-gray-200 overflow-hidden flex flex-col bg-gray-950 relative">
          <div className="flex-1 relative">
            <img
              src="/images/avatar-1.png"
              alt="You"
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur text-white text-xs px-3 py-1.5 rounded-md font-medium">
              Alex (You)
            </div>

            {/* AI Interviewer Bubble */}
            <div className="absolute top-4 right-4 w-28 h-36 rounded-lg overflow-hidden border-2 border-blue-500 shadow-2xl bg-gray-900">
              <img
                src="/images/avatar-2.png"
                alt="Interviewer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-1.5">
                <p className="text-[10px] text-white text-center font-medium">Echo (AI)</p>
              </div>
            </div>

            {/* Live indicator */}
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur px-3 py-1.5 rounded-md">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs text-white font-medium">LIVE</span>
            </div>
          </div>

          <div className="p-4 bg-gray-900 border-t border-white/10 flex items-center justify-center gap-3">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20 w-10 h-10"
            >
              <Mic className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20 w-10 h-10"
            >
              <Video className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20 w-10 h-10"
            >
              <Settings className="w-4 h-4" />
            </Button>
            <Button className="rounded-full px-5 font-medium bg-red-600 hover:bg-red-700 text-white gap-2">
              <PhoneOff className="w-4 h-4" /> End Interview
            </Button>
          </div>
        </Card>

        {/* Chat panel */}
        <Card className="lg:col-span-3 shadow-sm border-gray-200 overflow-hidden flex flex-col bg-white">
          <div className="p-4 border-b flex items-center justify-between shrink-0">
            <div>
              <h4 className="font-semibold text-gray-900">Live Transcript</h4>
              <p className="text-xs text-gray-500">Auto-saved · End-to-end encrypted</p>
            </div>
            <Badge className="bg-green-50 text-green-700 border-green-200 hover:bg-green-50">
              Recording
            </Badge>
          </div>

          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5 bg-gray-50/50">
            {messages.map((m, i) =>
              m.from === "ai" ? (
                <div key={i} className="flex gap-3 max-w-[85%]">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center shrink-0">
                    <BrainCircuit className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm p-4 text-sm text-gray-800 shadow-sm">
                    <p>{m.text}</p>
                    <span className="text-[10px] text-gray-400 block mt-2">{m.time}</span>
                  </div>
                </div>
              ) : (
                <div key={i} className="flex gap-3 max-w-[85%] self-end flex-row-reverse">
                  <img
                    src="/images/avatar-1.png"
                    alt="You"
                    className="w-8 h-8 rounded-full border object-cover shrink-0"
                  />
                  <div className="bg-blue-600 text-white rounded-2xl rounded-tr-sm p-4 text-sm shadow-sm">
                    <p>{m.text}</p>
                    <span className="text-[10px] text-blue-200 block mt-2">{m.time}</span>
                  </div>
                </div>
              )
            )}
          </div>

          <form onSubmit={handleSend} className="p-4 border-t bg-white shrink-0">
            <div className="relative flex items-center">
              <Input
                placeholder="Type your response or use voice..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="pr-12 bg-gray-50 border-gray-200"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 w-8 h-8 rounded-md bg-blue-600 hover:bg-blue-700"
              >
                <Send className="w-4 h-4" />
              </Button>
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
