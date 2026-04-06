import { Router } from "express";

const router = Router();

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const mandiPrices = [
  {
    id: 1,
    name: "Tomato",
    emoji: "🍅",
    location: "Kurnool Mandi",
    price: 28,
    unit: "kg",
    change: -5,
    sparkline: [32, 30, 28, 29, 27, 28, 28],
    recommendation: "BUY",
  },
  {
    id: 2,
    name: "Onion",
    emoji: "🧅",
    location: "Kurnool Mandi",
    price: 35,
    unit: "kg",
    change: 3,
    sparkline: [30, 31, 33, 32, 34, 35, 35],
    recommendation: "WAIT",
  },
  {
    id: 3,
    name: "Potato",
    emoji: "🥔",
    location: "Kurnool Mandi",
    price: 22,
    unit: "kg",
    change: -3,
    sparkline: [26, 25, 24, 25, 23, 22, 22],
    recommendation: "BUY",
  },
  {
    id: 4,
    name: "Sugar",
    emoji: "🍬",
    location: "Kurnool Mandi",
    price: 42,
    unit: "kg",
    change: -1,
    sparkline: [44, 43, 44, 43, 43, 42, 42],
    recommendation: "BUY",
  },
  {
    id: 5,
    name: "Rice",
    emoji: "🌾",
    location: "Kurnool Mandi",
    price: 38,
    unit: "kg",
    change: 4,
    sparkline: [34, 35, 36, 36, 37, 38, 38],
    recommendation: "WAIT",
  },
];

const demandForecast = [
  {
    id: 1,
    type: "festival",
    title: "Festival Alert",
    subtitle: "Diwali is in 7 days",
    description: "Last year your sales spiked 3× in this period",
    items: [
      { name: "Sugar", extra: "+20 kg" },
      { name: "Ghee", extra: "+5 L" },
      { name: "Dry Fruits", extra: "+3 kg" },
      { name: "Pooja items", extra: "+misc" },
    ],
  },
  {
    id: 2,
    type: "weather",
    title: "Weather Alert",
    subtitle: "Rain forecast for next 4 days in Kurnool",
    description: "Stock up on comfort foods and essentials",
    items: [
      { name: "Maggi noodles", extra: "2× usual stock" },
      { name: "Hot beverages", extra: "2× usual stock" },
      { name: "Umbrellas", extra: "+10 pieces" },
    ],
  },
  {
    id: 3,
    type: "trend",
    title: "Trend Alert",
    subtitle: "Rice sales up 40% in your area this week",
    description: "Consider stocking 15kg extra before weekend",
    items: [
      { name: "Basmati Rice", extra: "+10 kg" },
      { name: "Sona Masoori", extra: "+5 kg" },
    ],
  },
];

router.get("/mandi-prices", async (req, res) => {
  await delay(600);
  res.json(mandiPrices);
});

router.get("/demand-forecast", async (req, res) => {
  await delay(500);
  res.json(demandForecast);
});

export default router;
