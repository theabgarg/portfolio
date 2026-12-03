import base from "@/app/page.module.css";
import DemoLoader from "@/components/demo/DemoLoader";
import { DEPTH } from "@/components/demo/engine";
import styles from "@/components/showcase.module.css";
import SiteHeader from "@/components/SiteHeader";
import { PROFILE } from "@/data/profile";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "Live demo";
const DESCRIPTION =
  "A real-time order book fed by a synthetic market stream, processed in a Web Worker or on the main thread. Compare frame rate and main-thread load live.";
const ESSAY_URL = `${PROFILE.links.blog}/from-lag-to-liquid-how-we-unclogged-our-real-time-app-with-web-workers`;

export const metadata: Metadata = pageMetadata({
  title: `${TITLE}: Web Worker order book`,
  description: DESCRIPTION,
  path: "/demo",
});

const METERS = [
  ["Frames / sec", "How often the page repaints. 60 is smooth; anything well below it feels janky."],
  ["Main thread busy", "Share of time the main thread spends on the demo's own work (parsing and painting), and so isn't free for input."],
  ["Msgs processed / sec", "Feed messages actually parsed and applied. When the thread can't keep up, the backlog is dropped."],
  ["Worst frame", "The longest gap between two frames since the meters last updated. Over about 50 ms, input starts to feel slow."],
];

export default function DemoPage() {
  return (
    <div className={base.pageRoot}>
      <JsonLd data={[breadcrumbLd([{ name: TITLE, path: "/demo" }])]} />
      <SiteHeader />

      <main
        id="main"
        className={base.container}
        style={{ paddingTop: "clamp(4rem, 10vw, 7rem)", paddingBottom: "5rem" }}
      >
        <Link href="/" className={styles.back}>
          ← Home
        </Link>
        <h1 className={styles.title}>{TITLE}</h1>
        <p className={base.sectionLead}>
          A synthetic market feed at the rate you pick. Every message is JSON-parsed, applied to
          the book, and the depth ladder is re-sorted. The work is the same in both modes; only
          the thread changes. Turn the worker off and raise the rate to see what that costs.
        </p>
        <DemoLoader />

        <section className={base.section} aria-labelledby="how-title">
          <h2 id="how-title" className={base.sectionTitle}>How it works</h2>
          <p className={styles.prose}>
            A trading screen receives a stream of order-book updates over a WebSocket. Each one
            has to be parsed, merged into the book and turned into a sorted depth ladder before
            anything can be drawn. Done on the main thread, that work competes with rendering,
            scrolling and clicks, and at high message rates it wins.
          </p>
          <p className={styles.prose}>
            Here, a simulator generates updates as JSON strings, the same shape a real feed sends.
            With the worker on, a Web Worker parses and aggregates them and posts a small snapshot
            of the top {DEPTH} levels per side back roughly 60 times a second; the main thread only
            paints. With the worker off, the identical code runs on the main thread. The moving
            dot is driven by <code>requestAnimationFrame</code>, so any dropped frame shows up as
            a stutter.
          </p>
        </section>

        <section className={base.section} aria-labelledby="meters-title">
          <h2 id="meters-title" className={base.sectionTitle}>Reading the meters</h2>
          <dl className={styles.list}>
            {METERS.map(([name, text]) => (
              <div key={name}>
                <dt>
                  <strong>{name}</strong>
                </dt>
                <dd className={styles.prose}>{text}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>
            The demo pauses when it scrolls off-screen or the tab is hidden, and doesn&rsquo;t
            start on its own if your system asks for reduced motion.
          </p>
        </section>

        <section className={base.section} aria-labelledby="essay-title">
          <h2 id="essay-title" className={base.sectionTitle}>The longer story</h2>
          <p className={styles.prose}>
            This is a small version of a change made on a production trading platform. The essay{" "}
            <a className={base.textLink} href={ESSAY_URL}>
              From Lag to Liquid: How We Unclogged Our Real-Time App with Web Workers
            </a>{" "}
            covers what went wrong on the main thread and what moving the feed into a worker
            fixed.
          </p>
        </section>
      </main>

      <footer className={base.footer}>
        <div className={base.container}>
          <p className={base.footerCopy}>
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </div>
      </footer>
    </div>
  );
}
