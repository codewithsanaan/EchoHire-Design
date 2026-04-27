import { Link, useLocation } from "wouter";
import { ReactNode, useState, useEffect } from "react";
import {
  BarChart3,
  MessageSquare,
  FileText,
  Linkedin,
  Settings,
  HelpCircle,
  BrainCircuit,
  LogOut,
  Bell,
  Search,
  ChevronRight,
  Home,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Kbd } from "@/components/ui/kbd";

const NAV_ITEMS = [
  { href: "/dashboard", icon: BarChart3, label: "Dashboard" },
  { href: "/interview", icon: MessageSquare, label: "Mock Interviews" },
  { href: "/linkedin", icon: Linkedin, label: "LinkedIn Optimizer" },
  { href: "/resume", icon: FileText, label: "Resume Analysis" },
];

const HELP_TOPICS = [
  {
    title: "Getting started",
    body: "Pick a goal — practice an interview, polish your LinkedIn, or analyze your resume. Each tool gives you actionable feedback in under 60 seconds.",
  },
  {
    title: "Keyboard shortcuts",
    items: [
      { keys: ["⌘", "K"], desc: "Open search" },
      { keys: ["G", "D"], desc: "Go to Dashboard" },
      { keys: ["G", "I"], desc: "Go to Mock Interviews" },
      { keys: ["?"], desc: "Open this help panel" },
    ],
  },
  {
    title: "Need a human?",
    body: "Email support@echohire.ai — we reply within 4 business hours. Pro and Team plans get priority chat.",
  },
];

export function AppLayout({
  children,
  title,
  subtitle,
  actions,
}: {
  children: ReactNode;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  const [location] = useLocation();
  const [helpOpen, setHelpOpen] = useState(false);

  const currentNav = NAV_ITEMS.find((n) => n.href === location);

  // Keyboard shortcut: "?" opens help (heuristic 7)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (!isTyping && e.key === "?") {
        e.preventDefault();
        setHelpOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-900">
      {/* Sidebar */}
      <aside
        className="w-64 border-r bg-white flex-col hidden md:flex shrink-0 sticky top-0 h-screen"
        aria-label="Primary"
      >
        <div className="p-6 border-b">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl text-gray-900 tracking-tight"
            aria-label="EchoHire — back to homepage"
          >
            <div className="w-7 h-7 rounded bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center">
              <BrainCircuit className="w-4 h-4 text-white" />
            </div>
            EchoHire
          </Link>
        </div>
        <nav className="p-4 flex-1 flex flex-col gap-1" aria-label="Sections">
          {NAV_ITEMS.map((item) => {
            const active = location === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t flex flex-col gap-1">
          <button
            type="button"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100"
          >
            <Settings className="w-4 h-4" /> Settings
          </button>
          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100"
          >
            <HelpCircle className="w-4 h-4" /> Help & Support
          </button>
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100"
          >
            <LogOut className="w-4 h-4" /> Log out
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 border-b bg-white px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search interviews, resumes, jobs..."
                aria-label="Search"
                className="pl-9 pr-16 bg-gray-50 border-gray-200 h-9"
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1 text-[10px] text-gray-400 pointer-events-none">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-500 relative"
                  aria-label="Notifications (3 new)"
                >
                  <Bell className="w-4 h-4" />
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500"
                  />
                </Button>
              </TooltipTrigger>
              <TooltipContent>3 new notifications</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  aria-label="Account menu — Alex Johnson"
                  className="w-8 h-8 rounded-full overflow-hidden border focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
                >
                  <img
                    src="/images/avatar-1.png"
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              </TooltipTrigger>
              <TooltipContent>Alex Johnson · Pro plan</TooltipContent>
            </Tooltip>
          </div>
        </header>

        {/* Breadcrumbs (heuristic 6: recognition; heuristic 3: easy escape) */}
        {currentNav && (
          <nav
            aria-label="Breadcrumb"
            className="px-8 pt-5 flex items-center gap-1.5 text-xs text-gray-500"
          >
            <Link
              href="/dashboard"
              className="flex items-center gap-1 hover:text-gray-900 transition-colors"
            >
              <Home className="w-3 h-3" /> Home
            </Link>
            <ChevronRight className="w-3 h-3 text-gray-300" />
            <span aria-current="page" className="text-gray-900 font-medium">
              {currentNav.label}
            </span>
          </nav>
        )}

        {/* Page header */}
        <div className="px-8 pt-3 pb-4 flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
            {subtitle && <p className="text-gray-500 mt-1">{subtitle}</p>}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>

        {/* Content */}
        <main className="flex-1 px-8 pb-12">{children}</main>
      </div>

      {/* Help & Documentation drawer (heuristic 10) */}
      <Sheet open={helpOpen} onOpenChange={setHelpOpen}>
        <SheetTrigger asChild>
          <button
            type="button"
            aria-label="Open help"
            className="fixed bottom-5 right-5 z-30 w-11 h-11 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg flex items-center justify-center transition-colors"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        </SheetTrigger>
        <SheetContent className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Help & Documentation</SheetTitle>
            <SheetDescription>
              Press <Kbd>?</Kbd> anywhere to open this panel.
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 flex flex-col gap-6">
            {HELP_TOPICS.map((t) => (
              <section key={t.title}>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">
                  {t.title}
                </h3>
                {t.body && (
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {t.body}
                  </p>
                )}
                {t.items && (
                  <ul className="text-sm text-gray-700 flex flex-col gap-2">
                    {t.items.map((row) => (
                      <li
                        key={row.desc}
                        className="flex items-center justify-between"
                      >
                        <span>{row.desc}</span>
                        <span className="flex items-center gap-1">
                          {row.keys.map((k) => (
                            <Kbd key={k}>{k}</Kbd>
                          ))}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
