import { Router } from "express";
import { db, interviewSessionsTable, notificationsTable } from "@workspace/db";
import { and, eq } from "drizzle-orm";
import { requireAuth } from "../middlewares/authMiddleware";

const router = Router();

router.get("/interviews", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  const interviews = await db
    .select()
    .from(interviewSessionsTable)
    .where(eq(interviewSessionsTable.userId, userId))
    .orderBy(interviewSessionsTable.createdAt);
  res.json({ interviews });
});

router.post("/interviews", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  const { role, company } = req.body as { role: string; company?: string };
  if (!role) {
    res.status(400).json({ error: "role is required" });
    return;
  }
  const [session] = await db
    .insert(interviewSessionsTable)
    .values({ userId, role, company, status: "in_progress" })
    .returning();
  res.status(201).json(session);
});

router.post("/interviews/:id/complete", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  const id = Number(req.params.id);
  const { score, durationSecs, feedback, transcript } = req.body as {
    score: number;
    durationSecs: number;
    feedback?: string;
    transcript?: string;
  };
  const [session] = await db
    .update(interviewSessionsTable)
    .set({
      status: "completed",
      score,
      durationSecs,
      feedback,
      transcript,
      completedAt: new Date(),
    })
    .where(and(eq(interviewSessionsTable.id, id), eq(interviewSessionsTable.userId, userId)))
    .returning();
  if (!session) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  await db.insert(notificationsTable).values({
    userId,
    type: "interview_ready",
    title: "Interview feedback ready",
    body: `Your ${session.role} interview scored ${score}/100. Check your feedback now.`,
  });
  res.json(session);
});

export default router;
