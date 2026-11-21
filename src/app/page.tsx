import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import SiteHeader from "@/components/SiteHeader";
import { EXPERIENCE, PROFILE, PROJECTS } from "@/data/profile";
import { formatPostDate, getPosts } from "@/lib/blog";
import Image from "next/image";
import styles from "./page.module.css";

const HERO_LINKS = [
  { label: "GitHub", href: PROFILE.links.github, Icon: GitHubIcon, external: true },
  { label: "LinkedIn", href: PROFILE.links.linkedin, Icon: LinkedInIcon, external: true },
  { label: "Email", href: `mailto:${PROFILE.email}`, Icon: MailIcon, external: false },
  { label: "Resume (PDF)", href: PROFILE.resumeUrl, Icon: FileIcon, external: false },
];

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <div className={styles.pageRoot}>
      <SiteHeader />

      <main id="main" className={`${styles.page} ${styles.container}`}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <Image
            className={styles.avatar}
            src={PROFILE.avatar}
            alt=""
            width={96}
            height={96}
            priority
          />
          <div>
            <h1 id="hero-title" className={styles.name}>
              {PROFILE.name}
            </h1>
            <p className={styles.tagline}>{PROFILE.tagline}</p>
            <p className={styles.heroNote}>{PROFILE.heroNote}</p>
            <ul className={styles.heroLinks}>
              {HERO_LINKS.map(({ label, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <Icon className={styles.icon} />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="writing" className={styles.section} aria-labelledby="writing-title">
          <h2 id="writing-title" className={styles.sectionTitle}>Writing</h2>
          <ul className={styles.cardList}>
            {posts.map((post, index) => (
              <li
                key={post.url}
                className={`${styles.card} ${index === 0 ? styles.cardFeatured : ""}`}
              >
                {index === 0 && <span className={styles.badge}>Featured</span>}
                <h3 className={styles.cardTitle}>
                  <a className={styles.stretchedLink} href={post.url}>
                    {post.title}
                  </a>
                </h3>
                <p className={styles.cardMeta}>
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                </p>
                {index === 0 && <p className={styles.cardText}>{post.description}</p>}
              </li>
            ))}
          </ul>
          <p className={styles.sectionFoot}>
            <a className={styles.textLink} href={PROFILE.links.blog}>
              All posts on blog.theabgarg.com
            </a>
          </p>
        </section>

        <section id="projects" className={styles.section} aria-labelledby="projects-title">
          <h2 id="projects-title" className={styles.sectionTitle}>Projects</h2>
          <div className={styles.cardList}>
            {PROJECTS.map((project) => (
              <article key={project.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardText}>{project.description}</p>
                <div className={styles.cardLinks}>
                  {project.repo && <a href={project.repo}>Repo</a>}
                  {project.url && <a href={project.url}>Live</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className={styles.section} aria-labelledby="experience-title">
          <h2 id="experience-title" className={styles.sectionTitle}>Experience</h2>
          <ol className={styles.expList}>
            {EXPERIENCE.map((item) => (
              <li key={item.company} className={styles.expItem}>
                <div className={styles.expHead}>
                  <h3 className={styles.expTitle}>
                    {item.company}
                    <span className={styles.expRole}> · {item.title}</span>
                  </h3>
                  <span className={styles.period}>{item.period}</span>
                </div>
                <ul className={styles.expHighlights}>
                  {item.highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className={styles.sectionFoot}>
            Full detail in the{" "}
            <a className={styles.textLink} href={PROFILE.resumeUrl}>
              resume (PDF)
            </a>
            .
          </p>
        </section>

        <section id="contact" className={styles.section} aria-labelledby="contact-title">
          <h2 id="contact-title" className={styles.sectionTitle}>Contact</h2>
          <p className={styles.contactLine}>
            Hiring for real-time frontend work? Email{" "}
            <a className={styles.textLink} href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
          </p>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <p className={styles.footerCopy}>
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </div>
      </footer>
    </div>
  );
}
