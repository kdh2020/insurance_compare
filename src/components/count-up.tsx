"use client";

import { useEffect, useState } from "react";
import { formatWon } from "@/lib/utils";

type CountUpProps = {
  value: number;
  duration?: number;
};

export function CountUp({ value, duration = 900 }: CountUpProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = Math.max(1, Math.round(duration / 16));

    const animate = () => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      setDisplayValue(Math.round(value * Math.min(progress, 1)));

      if (frame < totalFrames) {
        requestAnimationFrame(animate);
      }
    };

    const id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, [duration, value]);

  return <>{formatWon(displayValue)}</>;
}
