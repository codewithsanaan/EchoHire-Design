import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  useListNotifications,
  useMarkNotificationRead,
  useMarkAllNotificationsRead,
} from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import {
  Bell,
  BrainCircuit,
  Briefcase,
  FileText,
  Loader2,
  CheckCheck,
  Inbox,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const TYPE_META = {
  interview_ready: { icon: BrainCircuit, label: "Interview", bg: "bg-[#D6E6F2]", text: "text-[#769FCD]" },
  resume_feedback: { icon: FileText, label: "Resume", bg: "bg-[#B9D7EA]/40", text: "text-[#5e87b8]" },
  job_match: { icon: Briefcase, label: "Jobs", bg: "bg-[#D6E6F2]/60", text: "text-[#4d77b3]" },
  system: { icon: Bell, label: "System", bg: "bg-slate-100", text: "text-slate-500" },
};

export default function Notifications() {
  const { toast } = useToast();
  const { data, isLoading, refetch } = useListNotifications();
  const { mutateAsync: markRead } = useMarkNotificationRead();
  const { mutateAsync: markAll } = useMarkAllNotificationsRead();

  const notifications = data?.notifications ?? [];
  const unread = notifications.filter((n) => !n.read);

  const handleMarkRead = async (id: number) => {
    await markRead({ id });
    await refetch();
  };

  const handleMarkAll = async () => {
    await markAll();
    await refetch();
    toast({ title: "All notifications marked as read" });
  };

  return (
    <AppLayout
      title="Notifications"
      subtitle={`${unread.length} unread`}
      actions={
        unread.length > 0 ? (
          <Button
            variant="outline"
            size="sm"
            onClick={handleMarkAll}
            className="gap-2 border-[#D6E6F2] text-[#5e87b8] hover:bg-[#D6E6F2]"
          >
            <CheckCheck className="w-4 h-4" /> Mark all read
          </Button>
        ) : undefined
      }
    >
      {isLoading ? (
        <div className="flex flex-col gap-2 max-w-2xl animate-pulse">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-white border border-[#D6E6F2] rounded-xl p-4 flex gap-4 items-start shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#D6E6F2] shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-1/3 bg-[#D6E6F2] rounded" />
                <div className="h-3 w-full bg-[#D6E6F2]/70 rounded" />
                <div className="h-2 w-1/4 bg-[#F7FBFC] rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 gap-3">
          <div className="w-14 h-14 rounded-full bg-[#D6E6F2] flex items-center justify-center">
            <Inbox className="w-7 h-7 text-[#769FCD]" />
          </div>
          <p className="text-slate-500 text-sm">You're all caught up! No notifications yet.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2 max-w-2xl">
          {notifications
            .slice()
            .reverse()
            .map((notif, i) => {
              const meta = TYPE_META[notif.type] ?? TYPE_META.system;
              const Icon = meta.icon;
              return (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Card
                    className={`border-[#D6E6F2] shadow-sm transition-all cursor-pointer hover:shadow-md ${
                      notif.read ? "opacity-60" : "bg-white"
                    }`}
                    onClick={() => !notif.read && handleMarkRead(notif.id)}
                  >
                    <CardContent className="p-4 flex items-start gap-4">
                      <div className={`w-9 h-9 rounded-full ${meta.bg} flex items-center justify-center shrink-0`}>
                        <Icon className={`w-4 h-4 ${meta.text}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-sm font-semibold text-slate-800">{notif.title}</span>
                          {!notif.read && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#769FCD] shrink-0" />
                          )}
                          <Badge className="ml-auto text-xs bg-[#D6E6F2]/60 text-[#5e87b8] border-none hover:bg-[#D6E6F2]/60">
                            {meta.label}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-500 leading-relaxed">{notif.body}</p>
                        <p className="text-xs text-slate-400 mt-1">
                          {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true })}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
        </div>
      )}
    </AppLayout>
  );
}
