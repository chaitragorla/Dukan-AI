import { Router } from "express";
import { PostScanBillBody } from "@workspace/api-zod";

const router = Router();

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const billItems = [
  { name: "Aloo", qty: 10, unit: "kg", unitPrice: 38, total: 380 },
  { name: "Onion", qty: 5, unit: "kg", unitPrice: 24, total: 120 },
  { name: "Sugar", qty: 2, unit: "kg", unitPrice: 45, total: 90 },
  { name: "Maggi", qty: 12, unit: "pcs", unitPrice: 14, total: 168 },
];

router.post("/scan-bill", async (req, res) => {
  await delay(3000);

  const parsed = PostScanBillBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid body" });
  }

  const total = billItems.reduce((sum, item) => sum + item.total, 0);

  res.json({
    items: billItems,
    total,
    itemCount: billItems.length,
  });
});

export default router;
