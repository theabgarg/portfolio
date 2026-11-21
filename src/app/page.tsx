import DemoLoader from "@/components/demo/DemoLoader";
import { ArrowIcon, FileIcon, GitHubIcon, LinkedInIcon } from "@/components/Icons";
import SiteHeader from "@/components/SiteHeader";
import { EXPERIENCE, PROFILE, PROJECTS } from "@/data/profile";
import { formatPostDate, getPosts } from "@/lib/blog";
import { getWeeklyDownloads } from "@/lib/stats";
import Image from "next/image";
import styles from "./page.module.css";

const HERO_LINKS = [
  { label: "GitHub", href: PROFILE.links.github, Icon: GitHubIcon, external: true },
  { label: "LinkedIn", href: PROFILE.links.linkedin, Icon: LinkedInIcon, external: true },
  { label: "Resume", href: PROFILE.resumeUrl, Icon: FileIcon, external: true },
];

export default async function HomePage() {
  const [posts, projects] = await Promise.all([
    getPosts(),
    Promise.all(
      PROJECTS.map(async (project) => {
        if (!project.npm) return project;
        const downloads = await getWeeklyDownloads(project.npm);
        if (downloads === null) return project;
        return {
          ...project,
          metric: { value: downloads.toLocaleString("en-US"), label: "npm downloads last week" },
        };
      }),
    ),
  ]);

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

        <section id="demo" className={styles.section} aria-labelledby="demo-title">
          <h2 id="demo-title" className={styles.sectionTitle}>Live demo</h2>
          <p className={styles.sectionLead}>
            A synthetic market feed at the rate you pick. Every message is JSON-parsed, applied to
            the book, and the depth ladder is re-sorted. The work is the same in both modes; only
            the thread changes. Turn the worker off and raise the rate to see what that costs.
          </p>
          <DemoLoader />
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
          <ul className={`${styles.cardList} ${styles.projectGrid}`}>
            {projects.map((project) => (
              <li key={project.title} className={styles.card}>
                {project.status && <span className={styles.badge}>{project.status}</span>}
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardText}>{project.pitch}</p>
                {project.metric && (
                  <p className={styles.metric}>
                    <span className={styles.metricValue}>{project.metric.value}</span>
                    <span className={styles.metricLabel}>{project.metric.label}</span>
                  </p>
                )}
                <ul className={styles.tags} aria-label="Built with">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className={styles.cardLinks}>
                  {project.repo && (
                    <a href={project.repo}>
                      <GitHubIcon className={styles.icon} />
                      Repo<span className={styles.srOnly}> for {project.title} on GitHub</span>
                    </a>
                  )}
                  {project.npm && (
                    <a href={`https://www.npmjs.com/package/${project.npm}`}>
                      <ArrowIcon className={styles.icon} />
                      npm<span className={styles.srOnly}> package {project.title}</span>
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo}>
                      <ArrowIcon className={styles.icon} />
                      {project.demoLabel ?? "Live demo"}
                      <span className={styles.srOnly}> for {project.title}</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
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
            <a
              className={styles.textLink}
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              resume
            </a>
            .
          </p>
        </section>

        <section id="contact" className={styles.section} aria-labelledby="contact-title">
          <h2 id="contact-title" className={styles.sectionTitle}>Contact</h2>
          <p className={styles.contactLine}>
            Hiring for real-time frontend work?{" "}
            <a
              className={styles.textLink}
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message me on LinkedIn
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
