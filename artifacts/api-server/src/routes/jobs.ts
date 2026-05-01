import { Router } from "express";
import { db, jobApplicationsTable } from "@workspace/db";
import { and, eq } from "drizzle-orm";
import { requireAuth } from "../middlewares/authMiddleware";

const router = Router();

router.get("/jobs", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  const jobs = await db
    .select()
    .from(jobApplicationsTable)
    .where(eq(jobApplicationsTable.userId, userId))
    .orderBy(jobApplicationsTable.createdAt);
  res.json({ jobs });
});

router.post("/jobs", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  const { company, role, status, url, notes, salary } = req.body as {
    company: string;
    role: string;
    status?: string;
    url?: string;
    notes?: string;
    salary?: string;
  };
  if (!company || !role) {
    res.status(400).json({ error: "company and role are required" });
    return;
  }
  const [job] = await db
    .insert(jobApplicationsTable)
    .values({
      userId,
      company,
      role,
      status: (status as "wishlist" | "applied" | "interview" | "offer" | "rejected") ?? "wishlist",
      url,
      notes,
      salary,
    })
    .returning();
  res.status(201).json(job);
});

router.patch("/jobs/:id", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  const id = Number(req.params.id);
  const { company, role, status, url, notes, salary } = req.body as {
    company?: string;
    role?: string;
    status?: string;
    url?: string;
    notes?: string;
    salary?: string;
  };
  const [job] = await db
    .update(jobApplicationsTable)
    .set({
      ...(company && { company }),
      ...(role && { role }),
      ...(status && { status: status as "wishlist" | "applied" | "interview" | "offer" | "rejected" }),
      ...(url !== undefined && { url }),
      ...(notes !== undefined && { notes }),
      ...(salary !== undefined && { salary }),
    })
    .where(and(eq(jobApplicationsTable.id, id), eq(jobApplicationsTable.userId, userId)))
    .returning();
  if (!job) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(job);
});

router.delete("/jobs/:id", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  const id = Number(req.params.id);
  const [deleted] = await db
    .delete(jobApplicationsTable)
    .where(and(eq(jobApplicationsTable.id, id), eq(jobApplicationsTable.userId, userId)))
    .returning();
  if (!deleted) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ success: true });
});

export default router;
