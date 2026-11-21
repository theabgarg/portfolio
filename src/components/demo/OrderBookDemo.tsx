"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./demo.module.css";
import { DEPTH, FeedSimulator, TICK_MS, type BookSnapshot, type WorkerCommand } from "./engine";

const RATES = [1_000, 5_000, 20_000, 50_000];
const DEFAULT_RATE = 5_000;
const METER_INTERVAL_MS = 500;
const PULSE_PERIOD_MS = 1_500;

type Mode = "worker" | "main";

interface Meters {
  fps: number;
  busy: number;
  msgs: number;
  worstFrame: number;
}

function setText(el: Element, value: string) {
  if (el.textContent !== value) el.textContent = value;
}

function writeRow(row: HTMLTableRowElement, ladder: number[], level: number, maxTotal: number) {
  const offset = level * 3;
  const [price, size, total] = row.cells;
  if (offset + 2 >= ladder.length) {
    setText(price, "—");
    setText(size, "");
    setText(total, "");
    row.style.setProperty("--depth", "0");
    return;
  }
  setText(price, (ladder[offset] / 100).toFixed(2));
  setText(size, String(ladder[offset + 1]));
  setText(total, String(ladder[offset + 2]));
  row.style.setProperty("--depth", (ladder[offset + 2] / maxTotal).toFixed(3));
}

export default function OrderBookDemo() {
  const [mode, setMode] = useState<Mode>("worker");
  const [rate, setRate] = useState(DEFAULT_RATE);
  // Never auto-play for visitors who asked for reduced motion.
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [visible, setVisible] = useState(true);
  const [meters, setMeters] = useState<Meters | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLTableRowElement[]>([]);
  const spreadRef = useRef<HTMLTableCellElement>(null);
  const pulseRef = useRef<HTMLSpanElement>(null);
  const workerRef = useRef<Worker | null>(null);
  const mainSimRef = useRef<FeedSimulator | null>(null);
  const rateRef = useRef(rate);

  const running = playing && visible;

  // Pause while scrolled away or in a background tab.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let inView = true;
    let pageVisible = !document.hidden;
    const update = () => setVisible(inView && pageVisible);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(el);
    const onVisibility = () => {
      pageVisible = !document.hidden;
      update();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    rateRef.current = rate;
    workerRef.current?.postMessage({ type: "rate", rate } satisfies WorkerCommand);
    mainSimRef.current?.setRate(rate);
  }, [rate]);

  useEffect(() => {
    if (!running) return;

    let latest: BookSnapshot | null = null;
    let processed = 0;
    let mainWork = 0;
    let frames = 0;
    let worstFrame = 0;
    let windowStart = performance.now();
    let lastFrame = windowStart;
    let raf = 0;
    let stopFeed: () => void;

    if (mode === "worker") {
      const worker = new Worker(new URL("./orderbook.worker.ts", import.meta.url), {
        type: "module",
      });
      worker.onmessage = (event: MessageEvent<BookSnapshot>) => {
        latest = event.data;
        processed += event.data.processed;
      };
      worker.postMessage({ type: "start", rate: rateRef.current } satisfies WorkerCommand);
      workerRef.current = worker;
      stopFeed = () => {
        worker.terminate();
        workerRef.current = null;
      };
    } else {
      const sim = (mainSimRef.current ??= new FeedSimulator(rateRef.current));
      sim.setRate(rateRef.current);
      const id = setInterval(() => {
        const start = performance.now();
        latest = sim.tick(start);
        processed += latest.processed;
        mainWork += performance.now() - start;
      }, TICK_MS);
      stopFeed = () => clearInterval(id);
    }

    const rows = rowsRef.current;
    const render = (snap: BookSnapshot) => {
      const last = (DEPTH - 1) * 3 + 2;
      const maxTotal = Math.max(snap.bids[last] ?? 0, snap.asks[last] ?? 0) || 1;
      for (let i = 0; i < DEPTH; i++) {
        // Asks are listed worst-first so the best ask sits next to the spread.
        writeRow(rows[i], snap.asks, DEPTH - 1 - i, maxTotal);
        writeRow(rows[DEPTH + i], snap.bids, i, maxTotal);
      }
      if (spreadRef.current && snap.asks.length && snap.bids.length) {
        const spread = (snap.asks[0] - snap.bids[0]) / 100;
        const mid = (snap.asks[0] + snap.bids[0]) / 200;
        setText(spreadRef.current, `Mid ${mid.toFixed(3)} · Spread ${spread.toFixed(2)}`);
      }
    };

    const frame = (now: number) => {
      frames++;
      worstFrame = Math.max(worstFrame, now - lastFrame);
      lastFrame = now;

      const start = performance.now();
      if (latest) {
        render(latest);
        latest = null;
      }
      // Driven from rAF on the main thread, so it stutters when the thread is blocked.
      pulseRef.current?.style.setProperty(
        "transform",
        `translateX(${((now % PULSE_PERIOD_MS) / PULSE_PERIOD_MS) * 100}%)`,
      );
      mainWork += performance.now() - start;

      const elapsed = now - windowStart;
      if (elapsed >= METER_INTERVAL_MS) {
        setMeters({
          fps: (frames * 1000) / elapsed,
          busy: Math.min(100, (mainWork / elapsed) * 100),
          msgs: (processed * 1000) / elapsed,
          worstFrame,
        });
        frames = 0;
        processed = 0;
        mainWork = 0;
        worstFrame = 0;
        windowStart = now;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      stopFeed();
      setMeters(null);
    };
  }, [running, mode]);

  const status = !playing
    ? "Paused."
    : !visible
      ? "Paused while off-screen."
      : mode === "worker"
        ? "Parsing in a Web Worker. The main thread only paints."
        : "Parsing on the main thread, competing with rendering and input.";

  return (
    <div ref={rootRef} className={styles.demo}>
      <div className={styles.controls}>
        <fieldset className={styles.segmented}>
          <legend className={styles.srOnly}>Where the feed is processed</legend>
          {(["worker", "main"] as const).map((value) => (
            <label key={value} className={styles.segment}>
              <input
                type="radio"
                name="demo-mode"
                value={value}
                checked={mode === value}
                onChange={() => setMode(value)}
              />
              <span>{value === "worker" ? "Worker on" : "Worker off"}</span>
            </label>
          ))}
        </fieldset>
        <label className={styles.rate}>
          <span>Feed rate</span>
          <select value={rate} onChange={(e) => setRate(Number(e.target.value))}>
            {RATES.map((value) => (
              <option key={value} value={value}>
                {value.toLocaleString("en-US")} msgs/s
              </option>
            ))}
          </select>
        </label>
        <button type="button" className={styles.play} onClick={() => setPlaying((p) => !p)}>
          {playing ? "Pause" : "Start"}
        </button>
      </div>

      <div className={styles.body}>
        <table className={styles.book}>
          <caption className={styles.srOnly}>Simulated order book with synthetic data</caption>
          <thead>
            <tr>
              <th scope="col">Price</th>
              <th scope="col">Size</th>
              <th scope="col">Total</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: DEPTH * 2 }, (_, i) => (
              <RowSlot key={i} index={i} rowsRef={rowsRef} spreadRef={spreadRef} />
            ))}
          </tbody>
        </table>

        <div className={styles.side}>
          <dl className={styles.meters}>
            <Meter label="Frames / sec" value={meters ? meters.fps.toFixed(0) : "—"} />
            <Meter label="Main thread busy" value={meters ? `${meters.busy.toFixed(0)}%` : "—"} />
            <Meter
              label="Msgs processed / sec"
              value={meters ? Math.round(meters.msgs).toLocaleString("en-US") : "—"}
            />
            <Meter label="Worst frame" value={meters ? `${meters.worstFrame.toFixed(0)} ms` : "—"} />
          </dl>
          <div className={styles.pulseTrack} aria-hidden="true">
            <span ref={pulseRef} className={styles.pulse}>
              <span />
            </span>
          </div>
          <p className={styles.pulseCaption}>
            The dot moves once per frame on the main thread. If it jumps, frames were dropped.
          </p>
          <p className={styles.status} role="status">
            {status}
          </p>
        </div>
      </div>
    </div>
  );
}

function RowSlot({
  index,
  rowsRef,
  spreadRef,
}: {
  index: number;
  rowsRef: React.RefObject<HTMLTableRowElement[]>;
  spreadRef: React.RefObject<HTMLTableCellElement | null>;
}) {
  const side = index < DEPTH ? styles.ask : styles.bid;
  const row = (
    <tr
      className={side}
      ref={(el) => {
        if (el) rowsRef.current[index] = el;
      }}
    >
      <td />
      <td />
      <td />
    </tr>
  );
  if (index !== DEPTH) return row;
  return (
    <>
      <tr className={styles.spreadRow}>
        <td colSpan={3} ref={spreadRef} />
      </tr>
      {row}
    </>
  );
}

function Meter({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.meter}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
