// Synthetic order-book feed shared by the Web Worker and the main-thread mode,
// so both modes do exactly the same work per message.

export const DEPTH = 10;
export const TICK_MS = 16;
// If the thread falls behind, drop the backlog instead of spiralling.
const MAX_CATCHUP_MS = 100;
const BOOK_RANGE = 150; // price levels kept on each side of the mid
const START_MID = 10_000; // in ticks of 0.01

export interface BookSnapshot {
  /** Flattened [price, size, cumulative] for the best DEPTH levels. */
  bids: number[];
  asks: number[];
  /** Messages processed since the previous snapshot. */
  processed: number;
}

export type WorkerCommand =
  | { type: "start"; rate: number }
  | { type: "rate"; rate: number }
  | { type: "stop" };

interface WireMessage {
  s: "b" | "a";
  p: number;
  q: number;
  seq: number;
}

export class FeedSimulator {
  private bids = new Map<number, number>();
  private asks = new Map<number, number>();
  private bidLadder: number[] = [];
  private askLadder: number[] = [];
  private mid = START_MID;
  private seq = 0;
  private carry = 0;
  private lastTick = 0;
  private processed = 0;

  constructor(private rate: number) {
    for (let i = 1; i <= BOOK_RANGE; i++) {
      this.bids.set(this.mid - i, randomSize());
      this.asks.set(this.mid + i, randomSize());
    }
    this.rebuildLadders();
  }

  setRate(rate: number) {
    this.rate = rate;
  }

  /** Generate and process the messages due since the last tick. */
  tick(now: number): BookSnapshot {
    const elapsed = this.lastTick ? Math.min(now - this.lastTick, MAX_CATCHUP_MS) : TICK_MS;
    this.lastTick = now;

    const due = (this.rate * elapsed) / 1000 + this.carry;
    const count = Math.floor(due);
    this.carry = due - count;

    for (let i = 0; i < count; i++) {
      // Messages arrive as strings, like WebSocket frames.
      this.handle(this.nextWireMessage());
    }

    const snapshot: BookSnapshot = {
      bids: this.bidLadder.slice(0, DEPTH * 3),
      asks: this.askLadder.slice(0, DEPTH * 3),
      processed: this.processed,
    };
    this.processed = 0;
    return snapshot;
  }

  private nextWireMessage(): string {
    if (Math.random() < 0.004) this.mid += Math.random() < 0.5 ? -1 : 1;
    const bid = Math.random() < 0.5;
    const offset = 1 + Math.floor(Math.random() ** 2 * BOOK_RANGE);
    const price = bid ? this.mid - offset : this.mid + offset;
    const size = Math.random() < 0.15 ? 0 : randomSize();
    return `{"s":"${bid ? "b" : "a"}","p":${price},"q":${size},"seq":${++this.seq}}`;
  }

  private handle(raw: string) {
    const msg = JSON.parse(raw) as WireMessage;
    const book = msg.s === "b" ? this.bids : this.asks;
    if (msg.q === 0) book.delete(msg.p);
    else book.set(msg.p, msg.q);

    // Drop crossed and far-away levels so the book stays bounded.
    for (const price of this.bids.keys()) {
      if (price >= this.mid || price < this.mid - BOOK_RANGE) this.bids.delete(price);
    }
    for (const price of this.asks.keys()) {
      if (price <= this.mid || price > this.mid + BOOK_RANGE) this.asks.delete(price);
    }

    // A typical naive pipeline: re-derive the sorted depth ladder per message.
    this.rebuildLadders();
    this.processed++;
  }

  private rebuildLadders() {
    this.bidLadder = toLadder(this.bids, (a, b) => b - a);
    this.askLadder = toLadder(this.asks, (a, b) => a - b);
  }
}

function toLadder(book: Map<number, number>, order: (a: number, b: number) => number): number[] {
  const prices = [...book.keys()].sort(order);
  const ladder: number[] = [];
  let total = 0;
  for (const price of prices) {
    const size = book.get(price)!;
    total += size;
    ladder.push(price, size, total);
  }
  return ladder;
}

function randomSize(): number {
  return 1 + Math.floor(Math.random() * 500);
}
