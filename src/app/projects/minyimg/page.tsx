import base from "@/app/page.module.css";
import ShowcaseShell, { CodeBlock } from "@/components/ShowcaseShell";
import styles from "@/components/showcase.module.css";
import { PROFILE } from "@/data/profile";
import { getWeeklyDownloads } from "@/lib/stats";
import type { Metadata } from "next";
import Image from "next/image";

const TITLE = "minyimg";
const PITCH =
  "Concurrent CLI that compresses JPG, PNG, WebP, GIF and SVG, and never writes a file bigger than the original.";

export const metadata: Metadata = {
  title: `${TITLE}: image compression CLI`,
  description: `${PITCH} Measured before/after results on real images.`,
  alternates: { canonical: "/projects/minyimg" },
  openGraph: {
    title: `${TITLE}: image compression CLI — ${PROFILE.name}`,
    description: `${PITCH} Measured before/after results on real images.`,
    url: "/projects/minyimg",
    type: "article",
    siteName: PROFILE.name,
  },
};

// Settings as implemented in minyimg@1.0.1 (dist/index.js).
const FORMATS = [
  ["JPG / JPEG", "sharp, mozjpeg encoder, quality 80", "Lossy"],
  ["PNG", "sharp, compression level 9, effort 10", "Lossless"],
  ["WebP", "sharp, quality 85, effort 6", "Lossy"],
  ["GIF", "sharp, 128-colour palette, dither 0.5, animation kept", "Lossy"],
  ["SVG", "SVGO preset-default, multipass", "Lossless"],
];

// Measured by running `minyimg@1.0.1 --path ./in --out ./out` (sharp 0.34.5,
// svgo 4.1.0) on copies of images from this site. Byte counts are exact.
const RESULTS = [
  {
    file: "avatar.jpg",
    dimensions: "848 × 848",
    before: 102_417,
    after: 68_447,
    note: "Re-encoded with mozjpeg",
  },
  {
    file: "apple-icon.png",
    dimensions: "180 × 180",
    before: 27_140,
    after: 13_936,
    note: "Lossless recompression",
  },
  {
    file: "template.png",
    dimensions: "900 × 600",
    before: 43_302,
    after: 43_302,
    note: "Output was not smaller, original kept",
  },
];

const COMPARISONS = [
  {
    label: "JPEG, lossy",
    width: 848,
    height: 848,
    original: { src: "/showcase/minyimg/avatar-original.jpg", bytes: 102_417 },
    output: { src: "/showcase/minyimg/avatar-minyimg.jpg", bytes: 68_447 },
  },
  {
    label: "PNG, lossless",
    width: 180,
    height: 180,
    original: { src: "/showcase/minyimg/apple-icon-original.png", bytes: 27_140 },
    output: { src: "/showcase/minyimg/apple-icon-minyimg.png", bytes: 13_936 },
  },
];

const formatKB = (bytes: number) => `${(bytes / 1024).toFixed(1)} KB`;
const saved = (before: number, after: number) =>
  before === after ? "0%" : `−${(((before - after) / before) * 100).toFixed(1)}%`;

export default async function MinyimgPage() {
  const downloads = await getWeeklyDownloads("minyimg");
  const totalBefore = RESULTS.reduce((sum, r) => sum + r.before, 0);
  const totalAfter = RESULTS.reduce((sum, r) => sum + r.after, 0);

  return (
    <ShowcaseShell
      title={TITLE}
      pitch={PITCH}
      repo="https://github.com/theabgarg/minyimg"
      npm="minyimg"
      weeklyDownloads={downloads}
    >
      <section className={base.section} aria-labelledby="run-title">
        <h2 id="run-title" className={base.sectionTitle}>Run it</h2>
        <p className={styles.prose}>No install needed. Point it at a folder:</p>
        <CodeBlock
          label="Compress into a separate folder"
          code="npx minyimg --path ./public/images --out ./public/images-min"
        />
        <p className={styles.note}>
          Without <code>--out</code> it overwrites the originals in place, so commit first. With{" "}
          <code>--out</code> it mirrors the nested folder structure.
        </p>
      </section>

      <section className={base.section} aria-labelledby="results-title">
        <h2 id="results-title" className={base.sectionTitle}>Measured results</h2>
        <p className={styles.prose}>
          minyimg 1.0.1 run on three images from this site. The sizes are exact byte counts; the
          last row shows the safety bailout.
        </p>
        <div
          className={styles.tableWrap}
          style={{ marginTop: "1rem" }}
          role="region"
          aria-labelledby="results-title"
          tabIndex={0}
        >
          <table className={styles.table}>
            <caption>One run with sharp 0.34.5 and svgo 4.1.0.</caption>
            <thead>
              <tr>
                <th scope="col">File</th>
                <th scope="col" className={styles.num}>Before</th>
                <th scope="col" className={styles.num}>After</th>
                <th scope="col" className={styles.num}>Saved</th>
                <th scope="col">What happened</th>
              </tr>
            </thead>
            <tbody>
              {RESULTS.map((r) => (
                <tr key={r.file}>
                  <th scope="row">
                    <code>{r.file}</code>
                    <br />
                    <span className={base.metricLabel}>{r.dimensions}</span>
                  </th>
                  <td className={styles.num}>{formatKB(r.before)}</td>
                  <td className={styles.num}>{formatKB(r.after)}</td>
                  <td className={styles.num}>{saved(r.before, r.after)}</td>
                  <td>{r.note}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">Total</th>
                <td className={styles.num}>{formatKB(totalBefore)}</td>
                <td className={styles.num}>{formatKB(totalAfter)}</td>
                <td className={styles.num}>{saved(totalBefore, totalAfter)}</td>
                <td />
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className={base.section} aria-labelledby="compare-title">
        <h2 id="compare-title" className={base.sectionTitle}>Before and after</h2>
        <p className={styles.prose}>
          These are the actual files, served without re-encoding, so you can judge the quality
          yourself. Open either image in a new tab to see it at full size.
        </p>
        <div className={styles.compare} style={{ marginTop: "1rem" }}>
          {COMPARISONS.map((c) => (
            <div key={c.label}>
              <h3 className={base.cardTitle}>{c.label}</h3>
              <div className={styles.comparePair} style={{ marginTop: "0.5rem" }}>
                {(
                  [
                    ["Original", c.original],
                    ["minyimg", c.output],
                  ] as const
                ).map(([name, img]) => (
                  <figure key={name} className={styles.figure}>
                    <Image
                      src={img.src}
                      alt={`${c.label}: ${name.toLowerCase()} file`}
                      width={c.width}
                      height={c.height}
                      unoptimized
                      loading="lazy"
                    />
                    <figcaption>
                      {name} · <strong>{formatKB(img.bytes)}</strong>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={base.section} aria-labelledby="formats-title">
        <h2 id="formats-title" className={base.sectionTitle}>Settings per format</h2>
        <div className={styles.tableWrap} role="region" aria-labelledby="formats-title" tabIndex={0}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Format</th>
                <th scope="col">Encoder settings</th>
                <th scope="col">Type</th>
              </tr>
            </thead>
            <tbody>
              {FORMATS.map(([format, settings, kind]) => (
                <tr key={format}>
                  <th scope="row">{format}</th>
                  <td>{settings}</td>
                  <td>{kind}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className={styles.list} style={{ marginTop: "1rem" }}>
          <li>
            <strong>Concurrency:</strong> one worker per CPU core via <code>p-limit</code>.
          </li>
          <li>
            <strong>Safety bailout:</strong> if the result is not smaller, the original bytes are
            kept.
          </li>
          <li>
            <strong>Failures:</strong> unreadable files are skipped and listed at the end, and the
            process exits with code 1 so CI notices.
          </li>
        </ul>
      </section>
    </ShowcaseShell>
  );
}
