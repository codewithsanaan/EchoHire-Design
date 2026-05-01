import { useState } from "react";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@workspace/replit-auth-web";
import { useToast } from "@/hooks/use-toast";
import {
  User,
  Bell,
  Shield,
  CreditCard,
  LogOut,
  ChevronRight,
  Camera,
  Check,
} from "lucide-react";

const SECTIONS = [
  { id: "profile", icon: User, label: "Profile" },
  { id: "notifications", icon: Bell, label: "Notification Preferences" },
  { id: "plan", icon: CreditCard, label: "Plan & Billing" },
  { id: "security", icon: Shield, label: "Security" },
];

export default function Settings() {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState("profile");
  const [saved, setSaved] = useState(false);

  const displayName = user
    ? [user.firstName, user.lastName].filter(Boolean).join(" ") || "Anonymous"
    : "";

  const handleSave = () => {
    setSaved(true);
    toast({ title: "Settings saved", description: "Your profile has been updated." });
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppLayout title="Settings" subtitle="Manage your account and preferences">
      <div className="flex gap-6 max-w-4xl">
        {/* Sidebar nav */}
        <Card className="border-[#D6E6F2] shadow-sm w-48 h-fit shrink-0">
          <CardContent className="p-2">
            {SECTIONS.map((s) => {
              const Icon = s.icon;
              const active = activeSection === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSection(s.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-left transition-colors ${
                    active ? "bg-[#D6E6F2] text-[#5e87b8]" : "text-slate-600 hover:bg-[#F7FBFC]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {s.label}
                </button>
              );
            })}
            <div className="my-2 border-t border-[#D6E6F2]" />
            <button
              type="button"
              onClick={logout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#5e87b8] hover:bg-[#D6E6F2] transition-colors"
            >
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </CardContent>
        </Card>

        {/* Content panel */}
        <div className="flex-1">
          {activeSection === "profile" && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="border-[#D6E6F2] shadow-sm">
                <CardContent className="p-6">
                  <h2 className="text-base font-semibold mb-6 text-slate-800">Profile Information</h2>

                  {/* Avatar */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      {user?.profileImageUrl ? (
                        <img
                          src={user.profileImageUrl}
                          alt={displayName}
                          className="w-16 h-16 rounded-full object-cover border-2 border-[#D6E6F2]"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-[#D6E6F2] flex items-center justify-center border-2 border-[#B9D7EA]">
                          <User className="w-7 h-7 text-[#769FCD]" />
                        </div>
                      )}
                      <button
                        type="button"
                        className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#769FCD] text-white flex items-center justify-center shadow-sm"
                        aria-label="Change avatar"
                      >
                        <Camera className="w-3 h-3" />
                      </button>
                    </div>
                    <div>
                      <div className="font-medium text-slate-800">{displayName}</div>
                      <div className="text-sm text-slate-500">{user?.email ?? "—"}</div>
                      <Badge className="mt-1 bg-[#D6E6F2] text-[#5e87b8] border-none text-xs">
                        Pro plan
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="text-xs font-medium text-slate-600 block mb-1">First name</label>
                      <Input
                        defaultValue={user?.firstName ?? ""}
                        className="border-[#D6E6F2] focus-visible:ring-[#769FCD]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-600 block mb-1">Last name</label>
                      <Input
                        defaultValue={user?.lastName ?? ""}
                        className="border-[#D6E6F2] focus-visible:ring-[#769FCD]"
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="text-xs font-medium text-slate-600 block mb-1">Email</label>
                    <Input
                      defaultValue={user?.email ?? ""}
                      disabled
                      className="border-[#D6E6F2] bg-[#F7FBFC] text-slate-400"
                    />
                    <p className="text-xs text-slate-400 mt-1">Email is managed by your Replit account.</p>
                  </div>
                  <div className="mb-6">
                    <label className="text-xs font-medium text-slate-600 block mb-1">Target role</label>
                    <Input
                      placeholder="Senior Frontend Engineer"
                      className="border-[#D6E6F2] focus-visible:ring-[#769FCD]"
                    />
                  </div>

                  <Button
                    onClick={handleSave}
                    className="bg-[#769FCD] hover:bg-[#5e87b8] text-white gap-2"
                  >
                    {saved ? <Check className="w-4 h-4" /> : null}
                    {saved ? "Saved!" : "Save changes"}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeSection === "notifications" && (
            <motion.div key="notifications" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="border-[#D6E6F2] shadow-sm">
                <CardContent className="p-6">
                  <h2 className="text-base font-semibold mb-6 text-slate-800">Notification Preferences</h2>
                  {[
                    { label: "Interview feedback ready", desc: "When a completed interview has feedback", on: true },
                    { label: "Resume analysis complete", desc: "When your resume has been analyzed", on: true },
                    { label: "Job match alerts", desc: "When a new job matches your profile", on: false },
                    { label: "Weekly progress digest", desc: "Summary of your career progress", on: true },
                    { label: "Product updates", desc: "New features and improvements", on: false },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start justify-between py-3 border-b border-[#D6E6F2] last:border-0">
                      <div>
                        <div className="text-sm font-medium text-slate-800">{item.label}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
                      </div>
                      <div
                        className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${
                          item.on ? "bg-[#769FCD]" : "bg-slate-200"
                        }`}
                      >
                        <div
                          className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                            item.on ? "translate-x-5" : "translate-x-0.5"
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeSection === "plan" && (
            <motion.div key="plan" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="border-[#769FCD]/30 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#769FCD] to-[#B9D7EA]" />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-semibold text-slate-800">Current Plan</h2>
                    <Badge className="bg-[#D6E6F2] text-[#5e87b8] border-none">Pro</Badge>
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">$99<span className="text-base font-normal text-slate-400">/mo</span></div>
                  <p className="text-sm text-slate-500 mb-6">Your next billing date is June 1, 2026.</p>
                  {[
                    "Unlimited mock interviews",
                    "Advanced resume analysis",
                    "LinkedIn optimization",
                    "GPT-4o & Claude 3.5 models",
                    "Priority support",
                  ].map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-slate-700 mb-2">
                      <Check className="w-4 h-4 text-[#769FCD]" /> {f}
                    </div>
                  ))}
                  <div className="flex gap-3 mt-6">
                    <Button variant="outline" className="border-[#D6E6F2] text-[#5e87b8]">
                      Manage billing
                    </Button>
                    <Button variant="ghost" className="text-slate-400 hover:text-[#5e87b8]">
                      Cancel plan
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeSection === "security" && (
            <motion.div key="security" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="border-[#D6E6F2] shadow-sm">
                <CardContent className="p-6">
                  <h2 className="text-base font-semibold mb-6 text-slate-800">Security</h2>
                  {[
                    { label: "Authentication", value: "Replit SSO (OIDC)", action: null },
                    { label: "Active sessions", value: "1 session", action: "Revoke all" },
                    { label: "Account created", value: "May 2026", action: null },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between py-3 border-b border-[#D6E6F2] last:border-0">
                      <div>
                        <div className="text-sm font-medium text-slate-800">{row.label}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{row.value}</div>
                      </div>
                      {row.action && (
                        <Button variant="ghost" size="sm" className="text-[#5e87b8] hover:bg-[#D6E6F2]">
                          {row.action} <ChevronRight className="w-3 h-3 ml-1" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <div className="mt-6 pt-4 border-t border-[#D6E6F2]">
                    <Button
                      onClick={logout}
                      variant="outline"
                      className="border-[#B9D7EA] text-[#5e87b8] hover:bg-[#D6E6F2] gap-2"
                    >
                      <LogOut className="w-4 h-4" /> Sign out of all devices
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
