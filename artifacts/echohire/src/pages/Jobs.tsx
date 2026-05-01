import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  useListJobs,
  useCreateJob,
  useUpdateJob,
  useDeleteJob,
} from "@workspace/api-client-react";
import {
  Plus,
  Briefcase,
  ExternalLink,
  Trash2,
  GripVertical,
  Building2,
  DollarSign,
  StickyNote,
  Loader2,
} from "lucide-react";

type Status = "wishlist" | "applied" | "interview" | "offer" | "rejected";

const COLUMNS: { id: Status; label: string; color: string; bg: string }[] = [
  { id: "wishlist", label: "Wishlist", color: "text-[#769FCD]", bg: "bg-[#D6E6F2]/60" },
  { id: "applied", label: "Applied", color: "text-[#5e87b8]", bg: "bg-[#B9D7EA]/40" },
  { id: "interview", label: "Interview", color: "text-[#4d77b3]", bg: "bg-[#769FCD]/20" },
  { id: "offer", label: "Offer", color: "text-[#3a5a7d]", bg: "bg-[#769FCD]/30" },
  { id: "rejected", label: "Rejected", color: "text-slate-400", bg: "bg-slate-100/60" },
];

interface JobForm {
  company: string;
  role: string;
  status: Status;
  url: string;
  salary: string;
  notes: string;
}

const EMPTY_FORM: JobForm = {
  company: "",
  role: "",
  status: "wishlist",
  url: "",
  salary: "",
  notes: "",
};

export default function Jobs() {
  const { toast } = useToast();
  const { data, isLoading, refetch } = useListJobs();
  const { mutateAsync: createJob } = useCreateJob();
  const { mutateAsync: updateJob } = useUpdateJob();
  const { mutateAsync: deleteJob } = useDeleteJob();

  const [addOpen, setAddOpen] = useState(false);
  const [editJob, setEditJob] = useState<null | { id: number; form: JobForm }>(null);
  const [form, setForm] = useState<JobForm>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const jobs = data?.jobs ?? [];

  const handleCreate = async () => {
    if (!form.company.trim() || !form.role.trim()) return;
    setSaving(true);
    try {
      await createJob({
        data: {
          company: form.company,
          role: form.role,
          status: form.status,
          url: form.url || undefined,
          salary: form.salary || undefined,
          notes: form.notes || undefined,
        },
      });
      await refetch();
      setAddOpen(false);
      setForm(EMPTY_FORM);
      toast({ title: "Job added", description: `${form.role} at ${form.company}` });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async () => {
    if (!editJob) return;
    setSaving(true);
    try {
      await updateJob({
        id: editJob.id,
        data: {
          company: editJob.form.company,
          role: editJob.form.role,
          status: editJob.form.status,
          url: editJob.form.url || undefined,
          salary: editJob.form.salary || undefined,
          notes: editJob.form.notes || undefined,
        },
      });
      await refetch();
      setEditJob(null);
      toast({ title: "Job updated" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number, role: string) => {
    await deleteJob({ id });
    await refetch();
    toast({ title: `${role} removed` });
  };

  const handleStatusChange = async (id: number, status: Status) => {
    await updateJob({ id, data: { status } });
    await refetch();
  };

  return (
    <AppLayout
      title="Job Tracker"
      subtitle={`${jobs.length} application${jobs.length !== 1 ? "s" : ""} tracked`}
      actions={
        <Button
          onClick={() => { setForm(EMPTY_FORM); setAddOpen(true); }}
          className="bg-[#769FCD] hover:bg-[#5e87b8] text-white gap-2"
        >
          <Plus className="w-4 h-4" /> Add Job
        </Button>
      }
    >
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4 animate-pulse">
          {COLUMNS.map((col) => (
            <div key={col.id} className="flex flex-col gap-3">
              <div className={`flex items-center justify-between px-3 py-2 rounded-lg ${col.bg}`}>
                <div className="h-3 w-16 rounded bg-current opacity-30" />
                <div className="h-4 w-5 rounded-full bg-current opacity-20" />
              </div>
              {[...Array(col.id === "wishlist" ? 2 : col.id === "applied" ? 3 : 1)].map((_, i) => (
                <div key={i} className="bg-white border border-[#D6E6F2] rounded-xl p-4 space-y-3 shadow-sm">
                  <div className="h-3 w-3/4 bg-[#D6E6F2] rounded" />
                  <div className="h-3 w-1/2 bg-[#D6E6F2]/70 rounded" />
                  <div className="h-2 w-full bg-[#F7FBFC] rounded" />
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4">
          {COLUMNS.map((col) => {
            const colJobs = jobs.filter((j) => j.status === col.id);
            return (
              <div key={col.id} className="flex flex-col gap-3">
                <div className={`flex items-center justify-between px-3 py-2 rounded-lg ${col.bg}`}>
                  <span className={`text-xs font-semibold uppercase tracking-wide ${col.color}`}>
                    {col.label}
                  </span>
                  <Badge className="text-xs bg-white/80 text-slate-600 border-none">
                    {colJobs.length}
                  </Badge>
                </div>
                <AnimatePresence>
                  {colJobs.map((job) => (
                    <motion.div
                      key={job.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Card
                        className="border-[#D6E6F2] shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                        onClick={() =>
                          setEditJob({
                            id: job.id,
                            form: {
                              company: job.company,
                              role: job.role,
                              status: job.status as Status,
                              url: job.url ?? "",
                              salary: job.salary ?? "",
                              notes: job.notes ?? "",
                            },
                          })
                        }
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-semibold text-slate-800 truncate">{job.role}</div>
                              <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                                <Building2 className="w-3 h-3" />
                                <span className="truncate">{job.company}</span>
                              </div>
                            </div>
                            <GripVertical className="w-4 h-4 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                          </div>
                          {job.salary && (
                            <div className="flex items-center gap-1 text-xs text-[#5e87b8] mt-1">
                              <DollarSign className="w-3 h-3" /> {job.salary}
                            </div>
                          )}
                          {job.notes && (
                            <div className="flex items-center gap-1 text-xs text-slate-400 mt-1 truncate">
                              <StickyNote className="w-3 h-3 shrink-0" />
                              <span className="truncate">{job.notes}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-2 mt-3 pt-2 border-t border-[#D6E6F2]">
                            <Select
                              value={job.status}
                              onValueChange={(v) => {
                                handleStatusChange(job.id, v as Status);
                              }}
                            >
                              <SelectTrigger
                                className="h-6 text-xs border-[#D6E6F2] bg-[#F7FBFC] px-2 flex-1"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent onClick={(e) => e.stopPropagation()}>
                                {COLUMNS.map((c) => (
                                  <SelectItem key={c.id} value={c.id}>
                                    {c.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            {job.url && (
                              <a
                                href={job.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="text-[#769FCD] hover:text-[#5e87b8]"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(job.id, job.role);
                              }}
                              className="text-slate-300 hover:text-[#5e87b8] transition-colors"
                              aria-label="Delete job"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {colJobs.length === 0 && (
                  <div className="border-2 border-dashed border-[#D6E6F2] rounded-lg p-4 text-center">
                    <Briefcase className="w-5 h-5 text-[#B9D7EA] mx-auto mb-1" />
                    <p className="text-xs text-slate-400">No jobs here</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Add Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add Job Application</DialogTitle>
          </DialogHeader>
          <JobForm form={form} onChange={setForm} />
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button
              onClick={handleCreate}
              disabled={saving || !form.company || !form.role}
              className="bg-[#769FCD] hover:bg-[#5e87b8] text-white"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Add Job
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={!!editJob} onOpenChange={() => setEditJob(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Job</DialogTitle>
          </DialogHeader>
          {editJob && (
            <JobForm
              form={editJob.form}
              onChange={(f) => setEditJob({ ...editJob, form: f })}
            />
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditJob(null)}>Cancel</Button>
            <Button
              onClick={handleUpdate}
              disabled={saving}
              className="bg-[#769FCD] hover:bg-[#5e87b8] text-white"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}

function JobForm({
  form,
  onChange,
}: {
  form: JobForm;
  onChange: (f: JobForm) => void;
}) {
  const set = (k: keyof JobForm) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...form, [k]: e.target.value });

  return (
    <div className="flex flex-col gap-3 py-2">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1">Company *</label>
          <Input
            value={form.company}
            onChange={set("company")}
            placeholder="Google"
            className="border-[#D6E6F2] focus-visible:ring-[#769FCD]"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1">Role *</label>
          <Input
            value={form.role}
            onChange={set("role")}
            placeholder="Frontend Engineer"
            className="border-[#D6E6F2] focus-visible:ring-[#769FCD]"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1">Status</label>
          <Select
            value={form.status}
            onValueChange={(v) => onChange({ ...form, status: v as Status })}
          >
            <SelectTrigger className="border-[#D6E6F2]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(["wishlist", "applied", "interview", "offer", "rejected"] as Status[]).map((s) => (
                <SelectItem key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1">Salary</label>
          <Input
            value={form.salary}
            onChange={set("salary")}
            placeholder="$120k–$150k"
            className="border-[#D6E6F2] focus-visible:ring-[#769FCD]"
          />
        </div>
      </div>
      <div>
        <label className="text-xs font-medium text-slate-600 block mb-1">Job URL</label>
        <Input
          value={form.url}
          onChange={set("url")}
          placeholder="https://jobs.lever.co/..."
          className="border-[#D6E6F2] focus-visible:ring-[#769FCD]"
        />
      </div>
      <div>
        <label className="text-xs font-medium text-slate-600 block mb-1">Notes</label>
        <Input
          value={form.notes}
          onChange={set("notes")}
          placeholder="Referral from Jane, strong culture fit..."
          className="border-[#D6E6F2] focus-visible:ring-[#769FCD]"
        />
      </div>
    </div>
  );
}
