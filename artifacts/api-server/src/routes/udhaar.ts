import { Router } from "express";
import { PostSendReminderBody } from "@workspace/api-zod";

const router = Router();

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const udhaarLedger = [
  { id: 1, name: "Ramesh", initials: "RM", amount: 300, daysAgo: 3 },
  { id: 2, name: "Sunita", initials: "SD", amount: 500, daysAgo: 7 },
  { id: 3, name: "Kavitha", initials: "KV", amount: 200, daysAgo: 1 },
];

router.get("/udhaar", async (req, res) => {
  await delay(400);
  res.json(udhaarLedger);
});

router.post("/send-reminder", async (req, res) => {
  await delay(800);

  const parsed = PostSendReminderBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid body" });
  }

  const { name } = parsed.data;
  res.json({
    sent: true,
    message: `WhatsApp reminder sent to ${name} ✓`,
  });
});

export default router;
