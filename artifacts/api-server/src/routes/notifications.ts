import { Router } from "express";
import { db, notificationsTable } from "@workspace/db";
import { and, eq } from "drizzle-orm";
import { requireAuth } from "../middlewares/authMiddleware";

const router = Router();

router.get("/notifications", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  const notifications = await db
    .select()
    .from(notificationsTable)
    .where(eq(notificationsTable.userId, userId))
    .orderBy(notificationsTable.createdAt);
  res.json({ notifications });
});

router.post("/notifications/:id/read", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  const id = Number(req.params.id);
  await db
    .update(notificationsTable)
    .set({ read: true })
    .where(and(eq(notificationsTable.id, id), eq(notificationsTable.userId, userId)));
  res.json({ success: true });
});

router.post("/notifications/read-all", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  await db
    .update(notificationsTable)
    .set({ read: true })
    .where(eq(notificationsTable.userId, userId));
  res.json({ success: true });
});

export default router;
