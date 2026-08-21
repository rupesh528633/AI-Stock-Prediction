"use client";

import { useEffect, useState } from "react";

export default function LiveStatus() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 text-sm text-green-400">
      <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>

      LIVE • Last Updated:
      {time.toLocaleTimeString()}
    </div>
  );
}