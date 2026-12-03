import base from "@/app/page.module.css";
import styles from "@/components/showcase.module.css";
import SiteHeader from "@/components/SiteHeader";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className={base.pageRoot}>
      <SiteHeader />
      <main id="main" className={`${base.page} ${base.container}`}>
        <h1 className={styles.title}>Page not found</h1>
        <p className={base.tagline}>There&rsquo;s nothing at this address.</p>
        <p className={base.cardLinks}>
          <Link href="/">Back to the home page</Link>
        </p>
      </main>
    </div>
  );
}
