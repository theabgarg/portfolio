import base from "@/app/page.module.css";
import { ArrowIcon } from "@/components/Icons";
import SiteHeader from "@/components/SiteHeader";
import { PROFILE } from "@/data/profile";
import { breadcrumbLd, JsonLd, PERSON_REF } from "@/lib/seo";
import Link from "next/link";
import styles from "./showcase.module.css";

interface ShowcaseShellProps {
  title: string;
  pitch: string;
  /** Site path of this page, e.g. "/projects/minyimg". */
  path: string;
  repo: string;
  npm: string;
  weeklyDownloads: number | null;
  children: React.ReactNode;
}

/** Shared frame for the per-project showcase pages under /projects. */
export default function ShowcaseShell({
  title,
  pitch,
  path,
  repo,
  npm,
  weeklyDownloads,
  children,
}: ShowcaseShellProps) {
  return (
    <div className={base.pageRoot}>
      <JsonLd
        data={[
          {
            "@type": "SoftwareSourceCode",
            name: title,
            description: pitch,
            url: `${PROFILE.siteUrl}${path}`,
            codeRepository: repo,
            sameAs: [`https://www.npmjs.com/package/${npm}`],
            author: PERSON_REF,
          },
          breadcrumbLd([
            { name: "Projects", path: "/#projects" },
            { name: title, path },
          ]),
        ]}
      />
      <SiteHeader />

      <main id="main" className={`${base.page} ${base.container}`}>
        <Link href="/#projects" className={styles.back}>
          ← All projects
        </Link>
        <h1 className={styles.title}>{title}</h1>
        <p className={base.tagline}>{pitch}</p>
        {weeklyDownloads !== null && (
          <p className={base.metric}>
            <span className={base.metricValue}>{weeklyDownloads.toLocaleString("en-US")}</span>
            <span className={base.metricLabel}>npm downloads last week</span>
          </p>
        )}
        <div className={base.cardLinks}>
          <a href={repo}>
            Repo<span className={base.srOnly}> for {title} on GitHub</span>
            <ArrowIcon className={base.arrow} />
          </a>
          <a href={`https://www.npmjs.com/package/${npm}`}>
            npm<span className={base.srOnly}> package {title}</span>
            <ArrowIcon className={base.arrow} />
          </a>
        </div>

        {children}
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

export function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    // Focusable so keyboard users can scroll long lines.
    <pre className={styles.code} tabIndex={0} aria-label={label}>
      <code>{code}</code>
    </pre>
  );
}
