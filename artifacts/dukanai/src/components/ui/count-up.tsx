import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CountUp({
  end,
  duration = 1.2,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / (duration * 1000), 1);
      
      // easeOut cubic
      const easeProgress = 1 - Math.pow(1 - percentage, 3);
      
      setCount(end * easeProgress);

      if (percentage < 1) {
        requestAnimationFrame(updateCount);
      }
    };
    requestAnimationFrame(updateCount);
  }, [end, duration]);

  const formatted =
    prefix === "₹"
      ? new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: decimals,
        }).format(count)
      : prefix +
        count.toLocaleString("en-IN", { maximumFractionDigits: decimals }) +
        suffix;

  return <span>{formatted}</span>;
}
