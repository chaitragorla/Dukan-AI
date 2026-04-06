import { Router } from "express";
import { db } from "@workspace/db";
import { voiceEntriesTable, insertVoiceEntrySchema } from "@workspace/db";
import { desc, eq } from "drizzle-orm";
import { PostVoiceLogBody, DeleteVoiceEntryParams } from "@workspace/api-zod";

const router = Router();

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function parseTranscript(transcript: string): { item: string; qty: number; unit: string; price: number; total: number } {
  const t = transcript.toLowerCase();

  const items: Record<string, string> = {
    aloo: "Aloo",
    potato: "Aloo",
    rice: "Rice",
    chawal: "Rice",
    chaawal: "Rice",
    sugar: "Sugar",
    cheeni: "Sugar",
    onion: "Onion",
    pyaaz: "Onion",
    pyaz: "Onion",
    tomato: "Tomato",
    tamatar: "Tomato",
    daal: "Dal",
    dal: "Dal",
    atta: "Atta",
    flour: "Atta",
    oil: "Oil",
    tel: "Oil",
    ghee: "Ghee",
    maggi: "Maggi",
    biscuit: "Biscuit",
    namak: "Namak",
    salt: "Namak",
  };

  let item = "Item";
  for (const [key, val] of Object.entries(items)) {
    if (t.includes(key)) {
      item = val;
      break;
    }
  }

  const qtyMatch = t.match(/(\d+(?:\.\d+)?)\s*(?:kilo|kg|kilogram|liter|litre|l|piece|pcs|pc)/i);
  const qty = qtyMatch ? parseFloat(qtyMatch[1]) : 2;

  const unitMatch = t.match(/(\d+(?:\.\d+)?)\s*(kilo|kg|kilogram)/i);
  const unit = unitMatch ? "kg" : t.match(/(\d+(?:\.\d+)?)\s*(liter|litre|l)/i) ? "L" : "kg";

  const numMatches = t.match(/\b(\d+)\b/g);
  let price = 40;
  if (numMatches && numMatches.length >= 2) {
    const nums = numMatches.map(Number).filter(n => n > 5 && n < 1000);
    if (nums.length >= 2) {
      price = nums[nums.length - 1];
    } else if (nums.length === 1) {
      price = nums[0];
    }
  }

  return {
    item,
    qty,
    unit,
    price,
    total: qty * price,
  };
}

router.post("/voice-log", async (req, res) => {
  await delay(1200);

  const parsed = PostVoiceLogBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid body" });
  }

  const { transcript } = parsed.data;
  const parsed2 = parseTranscript(transcript);

  const [inserted] = await db
    .insert(voiceEntriesTable)
    .values({
      item: parsed2.item,
      qty: parsed2.qty.toString(),
      unit: parsed2.unit,
      price: parsed2.price.toString(),
      total: parsed2.total.toString(),
    })
    .returning();

  res.json({
    id: inserted.id,
    item: inserted.item,
    qty: parseFloat(inserted.qty),
    unit: inserted.unit,
    price: parseFloat(inserted.price),
    total: parseFloat(inserted.total),
  });
});

router.get("/voice-entries", async (req, res) => {
  const entries = await db
    .select()
    .from(voiceEntriesTable)
    .orderBy(desc(voiceEntriesTable.createdAt))
    .limit(20);

  function timeAgo(date: Date): string {
    const diff = Date.now() - date.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "just now";
    if (mins < 60) return `${mins} min${mins > 1 ? "s" : ""} ago`;
    const hrs = Math.floor(mins / 60);
    return `${hrs} hour${hrs > 1 ? "s" : ""} ago`;
  }

  if (entries.length === 0) {
    return res.json([
      { id: 1, item: "Aloo", qty: 2, unit: "kg", price: 40, total: 80, timeAgo: "2 mins ago", createdAt: new Date().toISOString() },
      { id: 2, item: "Rice", qty: 5, unit: "kg", price: 38, total: 190, timeAgo: "15 mins ago", createdAt: new Date().toISOString() },
      { id: 3, item: "Sugar", qty: 3, unit: "kg", price: 42, total: 126, timeAgo: "1 hour ago", createdAt: new Date().toISOString() },
    ]);
  }

  res.json(entries.map((e) => ({
    id: e.id,
    item: e.item,
    qty: parseFloat(e.qty),
    unit: e.unit,
    price: parseFloat(e.price),
    total: parseFloat(e.total),
    timeAgo: timeAgo(new Date(e.createdAt)),
    createdAt: e.createdAt.toISOString(),
  })));
});

router.delete("/voice-entries/:id", async (req, res) => {
  const params = DeleteVoiceEntryParams.safeParse({ id: parseInt(req.params.id) });
  if (!params.success) {
    return res.status(400).json({ error: "Invalid id" });
  }

  await db.delete(voiceEntriesTable).where(eq(voiceEntriesTable.id, params.data.id));
  res.json({ success: true });
});

export default router;
