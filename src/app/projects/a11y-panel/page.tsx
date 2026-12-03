import base from "@/app/page.module.css";
import A11yPanelWidget from "@/components/A11yPanelWidget";
import ShowcaseShell, { CodeBlock } from "@/components/ShowcaseShell";
import styles from "@/components/showcase.module.css";
import { PROFILE } from "@/data/profile";
import { getWeeklyDownloads } from "@/lib/stats";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const TITLE = "a11y-panel";
const PITCH =
  "Drop-in React widget that lets visitors adjust type, spacing and contrast, with preferences saved across visits.";

export const metadata: Metadata = {
  title: `${TITLE}: React accessibility widget`,
  description: `${PITCH} Try the live widget on this page.`,
  alternates: { canonical: "/projects/a11y-panel" },
  openGraph: {
    title: `${TITLE}: React accessibility widget — ${PROFILE.name}`,
    description: `${PITCH} Try the live widget on this page.`,
    url: "/projects/a11y-panel",
    type: "article",
    siteName: PROFILE.name,
  },
};

const FEATURES = [
  ["Font styling", "size, colour, emphasis and text case"],
  ["Layout", "line height, letter spacing and text alignment"],
  ["Visual assistance", "highlight links and titles, or hide non-essential images"],
  ["Contrast modes", "high contrast, low contrast and monochrome"],
  ["Draggable panel", "grouped tabs for typography, colours and display"],
  ["Persistence", "preferences saved in localStorage under a configurable key"],
];

const PROPS = [
  ["theme", "WidgetTheme", "Partial theme object that overrides the widget's default colours."],
  ["initialPosition", "{ x: number; y: number }", "Starting coordinates for the draggable trigger."],
  ["customIcon", "React.ReactNode", "Replaces the default accessibility icon."],
  ["storageKey", "string", "Custom localStorage key for persisted settings."],
];

const USAGE = `import { AccessibilityWidget } from "a11y-panel";

export default function App() {
  return (
    <>
      <AccessibilityWidget />
      <main>{/* your app */}</main>
    </>
  );
}`;

export default async function A11yPanelPage() {
  const downloads = await getWeeklyDownloads("a11y-panel");

  return (
    <ShowcaseShell
      title={TITLE}
      pitch={PITCH}
      repo="https://github.com/theabgarg/a11y-panel"
      npm="a11y-panel"
      weeklyDownloads={downloads}
    >
      <A11yPanelWidget />

      <section className={base.section} aria-labelledby="try-title">
        <h2 id="try-title" className={base.sectionTitle}>Try it</h2>
        <p className={styles.prose}>
          The real widget from npm is running on this page. Open it with the floating
          accessibility button, change a setting, and watch the sample below (and the rest of the
          page) update. Your choices are saved in this browser only.
        </p>
        <div className={styles.sample} style={{ marginTop: "1rem" }}>
          <h3>Sample content</h3>
          <p>
            Real-time trading screens pack prices, sizes and alerts into a small space. Readers who
            need larger text, more line spacing or stronger contrast should not have to fight the
            layout to get it. <Link href="/#demo">This link</Link> shows how link highlighting looks.
          </p>
          <div className={styles.sampleRow}>
            <Image src={PROFILE.avatar} alt="Portrait of Abhishek Garg" width={72} height={72} />
            <p>Turn on “hide images” and this photo disappears; monochrome strips its colour.</p>
          </div>
        </div>
      </section>

      <section className={base.section} aria-labelledby="features-title">
        <h2 id="features-title" className={base.sectionTitle}>What it adjusts</h2>
        <ul className={styles.list}>
          {FEATURES.map(([name, detail]) => (
            <li key={name}>
              <strong>{name}:</strong> {detail}
            </li>
          ))}
        </ul>
      </section>

      <section className={base.section} aria-labelledby="install-title">
        <h2 id="install-title" className={base.sectionTitle}>Install and use</h2>
        <CodeBlock label="Install command" code="npm install a11y-panel" />
        <CodeBlock label="Usage example" code={USAGE} />
        <p className={styles.note}>
          No runtime dependencies; React 16.8 to 19 as a peer. The ES bundle of v1.1.0 is 11.5 KB
          gzipped. On this page it loads only in the browser, after the content.
        </p>
      </section>

      <section className={base.section} aria-labelledby="props-title">
        <h2 id="props-title" className={base.sectionTitle}>Props</h2>
        <div className={styles.tableWrap} role="region" aria-labelledby="props-title" tabIndex={0}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Prop</th>
                <th scope="col">Type</th>
                <th scope="col">Description</th>
              </tr>
            </thead>
            <tbody>
              {PROPS.map(([name, type, description]) => (
                <tr key={name}>
                  <th scope="row">
                    <code>{name}</code>
                  </th>
                  <td>
                    <code>{type}</code>
                  </td>
                  <td>{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </ShowcaseShell>
  );
}
