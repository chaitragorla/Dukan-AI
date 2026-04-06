import { Router } from "express";
import { db } from "@workspace/db";
import { voiceEntriesTable } from "@workspace/db";
import { desc, sql } from "drizzle-orm";

const router = Router();

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const udhaarData = [
  { id: 1, name: "Ramesh", initials: "RM", amount: 300, daysAgo: 3 },
  { id: 2, name: "Sunita", initials: "SD", amount: 500, daysAgo: 7 },
  { id: 3, name: "Kavitha", initials: "KV", amount: 200, daysAgo: 1 },
];

router.get("/dashboard-stats", async (req, res) => {
  await delay(400);

  const recentEntries = await db
    .select()
    .from(voiceEntriesTable)
    .orderBy(desc(voiceEntriesTable.createdAt))
    .limit(5);

  const todayTotal = recentEntries.reduce(
    (sum, e) => sum + parseFloat(e.total),
    0,
  );
  const baseSales = 2340;

  function timeAgo(date: Date): string {
    const diff = Date.now() - date.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "just now";
    if (mins < 60) return `${mins} min${mins > 1 ? "s" : ""} ago`;
    const hrs = Math.floor(mins / 60);
    return `${hrs} hour${hrs > 1 ? "s" : ""} ago`;
  }

  const recentActivity = recentEntries.map((e) => ({
    id: e.id,
    description: `Logged: ${e.qty} ${e.unit} ${e.item} @ ₹${e.price}/kg`,
    amount: parseFloat(e.total),
    timeAgo: timeAgo(new Date(e.createdAt)),
    createdAt: e.createdAt.toISOString(),
  }));

  if (recentActivity.length === 0) {
    recentActivity.push(
      { id: 100, description: "Logged: 2 kg Aloo @ ₹40/kg — ₹80", amount: 80, timeAgo: "2 mins ago", createdAt: new Date().toISOString() },
      { id: 101, description: "Logged: 5 kg Rice @ ₹38/kg — ₹190", amount: 190, timeAgo: "15 mins ago", createdAt: new Date().toISOString() },
      { id: 102, description: "Logged: 3 kg Sugar @ ₹42/kg — ₹126", amount: 126, timeAgo: "1 hour ago", createdAt: new Date().toISOString() },
      { id: 103, description: "Logged: 2 kg Onion @ ₹35/kg — ₹70", amount: 70, timeAgo: "2 hours ago", createdAt: new Date().toISOString() },
      { id: 104, description: "Logged: 1 kg Tomato @ ₹28/kg — ₹28", amount: 28, timeAgo: "3 hours ago", createdAt: new Date().toISOString() },
    );
  }

  res.json({
    sales: baseSales + todayTotal,
    items: 47 + recentEntries.length,
    udhaar: udhaarData.reduce((s, u) => s + u.amount, 0),
    topSelling: [
      { name: "Aloo", qty: 12, unit: "kg" },
      { name: "Rice", qty: 8, unit: "kg" },
      { name: "Sugar", qty: 5, unit: "kg" },
    ],
    recentActivity,
  });
});

router.get("/recent-activity", async (req, res) => {
  await delay(400);

  const entries = await db
    .select()
    .from(voiceEntriesTable)
    .orderBy(desc(voiceEntriesTable.createdAt))
    .limit(10);

  function timeAgo(date: Date): string {
    const diff = Date.now() - date.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "just now";
    if (mins < 60) return `${mins} min${mins > 1 ? "s" : ""} ago`;
    const hrs = Math.floor(mins / 60);
    return `${hrs} hour${hrs > 1 ? "s" : ""} ago`;
  }

  const activity = entries.map((e) => ({
    id: e.id,
    description: `Logged: ${e.qty} ${e.unit} ${e.item} @ ₹${e.price}/kg`,
    amount: parseFloat(e.total),
    timeAgo: timeAgo(new Date(e.createdAt)),
    createdAt: e.createdAt.toISOString(),
  }));

  if (activity.length === 0) {
    return res.json([
      { id: 100, description: "Logged: 2 kg Aloo @ ₹40/kg — ₹80", amount: 80, timeAgo: "2 mins ago", createdAt: new Date().toISOString() },
      { id: 101, description: "Logged: 5 kg Rice @ ₹38/kg — ₹190", amount: 190, timeAgo: "15 mins ago", createdAt: new Date().toISOString() },
      { id: 102, description: "Logged: 3 kg Sugar @ ₹42/kg — ₹126", amount: 126, timeAgo: "1 hour ago", createdAt: new Date().toISOString() },
      { id: 103, description: "Logged: 2 kg Onion @ ₹35/kg — ₹70", amount: 70, timeAgo: "2 hours ago", createdAt: new Date().toISOString() },
      { id: 104, description: "Logged: 1 kg Tomato @ ₹28/kg — ₹28", amount: 28, timeAgo: "3 hours ago", createdAt: new Date().toISOString() },
    ]);
  }

  res.json(activity);
});

export default router;
