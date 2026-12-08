"use client";

import { useEffect, useState } from "react";

/** 0 during the static build and first render, so server and browser markup match. */
export function useNow(): number {
  const [now, setNow] = useState(0);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());
  }, []);
  return now;
}
