"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import styles from "./demo.module.css";

function DemoPlaceholder() {
  return (
    <div className={styles.placeholder}>
      <p>Loading the live order book…</p>
    </div>
  );
}

const OrderBookDemo = dynamic(() => import("./OrderBookDemo"), {
  ssr: false,
  loading: DemoPlaceholder,
});

/** Loads the demo's code only once the section is about to scroll into view. */
export default function DemoLoader() {
  const slotRef = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = slotRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={slotRef} className={styles.slot}>
      {load ? <OrderBookDemo /> : <DemoPlaceholder />}
    </div>
  );
}
