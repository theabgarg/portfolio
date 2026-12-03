import DemoLoader from "@/components/demo/DemoLoader";
import { ArrowIcon } from "@/components/Icons";
import SiteHeader from "@/components/SiteHeader";
import { EARLIER_EXPERIENCE, EXPERIENCE, PROFILE, PROJECTS } from "@/data/profile";
import { formatPostDate, getPosts } from "@/lib/blog";
import { getWeeklyDownloads } from "@/lib/stats";
import Image from "next/image";
import styles from "./page.module.css";

const HERO_LINKS = [
  { label: "GitHub", href: PROFILE.links.github },
  { label: "LinkedIn", href: PROFILE.links.linkedin },
  { label: "Resume", href: PROFILE.resumeUrl },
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

  const [firstName, ...rest] = PROFILE.name.split(" ");
  const [featured, ...otherPosts] = posts;
  const current = EXPERIENCE[0];
  const allRoles = [...EXPERIENCE, ...EARLIER_EXPERIENCE];
  const careerStartYear = allRoles[allRoles.length - 1].period.split(" – ")[0].split(" ")[1];

  const facts = [
    { label: "Currently", value: current.title },
    { label: "Focus", value: "Real-time trading interfaces" },
    { label: "Toolkit", value: "React · TypeScript · Web Workers · Go" },
  ];

  // Structured data so search engines can show a proper profile result for the name.
  const SITE_URL = PROFILE.siteUrl;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: SITE_URL,
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      alternateName: PROFILE.githubUsername,
      url: SITE_URL,
      image: `${SITE_URL}${PROFILE.avatar}`,
      jobTitle: PROFILE.role,
      description: PROFILE.tagline,
      worksFor: { "@type": "Organization", name: current.company },
      knowsAbout: ["React", "TypeScript", "JavaScript", "Web Workers", "WebSockets", "Go", "Frontend performance"],
      sameAs: [PROFILE.links.github, PROFILE.links.linkedin, PROFILE.links.blog],
    },
  };

  return (
    <div className={styles.pageRoot}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />

      <main id="main">
        <section className={`${styles.hero} ${styles.container}`} aria-labelledby="hero-title">
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>{PROFILE.role}</p>
            <h1 id="hero-title" className={styles.name}>
              <span>{firstName}</span> <em>{rest.join(" ")}</em>
            </h1>
            <p className={styles.tagline}>{PROFILE.tagline}</p>
            <p className={styles.heroNote}>{PROFILE.heroNote}</p>
            <ul className={styles.heroLinks}>
              {HERO_LINKS.map(({ label, href }, index) => (
                <li key={label}>
                  <a
                    className={index === 0 ? styles.buttonPrimary : styles.buttonGhost}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                    <ArrowIcon className={styles.arrow} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <figure className={styles.portrait}>
            <div className={styles.portraitFrame}>
              <Image
                src={PROFILE.portrait}
                alt="Portrait of Abhishek Garg"
                width={384}
                height={480}
                sizes="(max-width: 860px) 224px, 384px"
                preload
                fetchPriority="high"
              />
            </div>
            <figcaption>Building for the web since {careerStartYear}</figcaption>
          </figure>
        </section>

        <div className={styles.container}>
          <dl className={styles.facts}>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <section
          id="demo"
          className={`${styles.section} ${styles.container}`}
          aria-labelledby="demo-title"
        >
          <SectionHead id="demo-title" index={1} kicker="Runs in your browser">
            Live demo
          </SectionHead>
          <p className={styles.sectionLead}>
            A synthetic market feed at the rate you pick. Every message is JSON-parsed, applied to
            the book, and the depth ladder is re-sorted. The work is the same in both modes; only
            the thread changes. Turn the worker off and raise the rate to see what that costs.
          </p>
          <DemoLoader />
        </section>

        <section
          id="writing"
          className={`${styles.section} ${styles.container}`}
          aria-labelledby="writing-title"
        >
          <SectionHead id="writing-title" index={2} kicker="From the blog">
            Writing
          </SectionHead>
          <div className={styles.writingGrid}>
            {featured && (
              <article className={`${styles.surface} ${styles.featured}`}>
                <span className={styles.badge}>Featured essay</span>
                <h3 className={styles.featuredTitle}>
                  <a className={styles.stretchedLink} href={featured.url}>
                    {featured.title}
                  </a>
                </h3>
                <p className={styles.cardText}>{featured.description}</p>
                <p className={styles.featuredFoot}>
                  <time className={styles.cardMeta} dateTime={featured.date}>
                    {formatPostDate(featured.date)}
                  </time>
                  <span className={styles.readMore} aria-hidden="true">
                    Read essay
                    <ArrowIcon className={styles.arrow} />
                  </span>
                </p>
              </article>
            )}
            <div>
              <ul className={styles.postList}>
                {otherPosts.map((post) => (
                  <li key={post.url} className={styles.post}>
                    <time className={styles.cardMeta} dateTime={post.date}>
                      {formatPostDate(post.date)}
                    </time>
                    <h3 className={styles.postTitle}>
                      <a className={styles.stretchedLink} href={post.url}>
                        {post.title}
                      </a>
                    </h3>
                  </li>
                ))}
              </ul>
              <p className={styles.sectionFoot}>
                <a className={styles.textLink} href={PROFILE.links.blog}>
                  All posts on blog.theabgarg.com
                </a>
              </p>
            </div>
          </div>
        </section>

        <section
          id="projects"
          className={`${styles.section} ${styles.container}`}
          aria-labelledby="projects-title"
        >
          <SectionHead id="projects-title" index={3} kicker="Open source">
            Projects
          </SectionHead>
          <ul className={`${styles.cardList} ${styles.projectGrid}`}>
            {projects.map((project, index) => (
              <li key={project.title} className={`${styles.surface} ${styles.card}`}>
                <div className={styles.cardTop}>
                  <span className={styles.cardNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {project.status && <span className={styles.badge}>{project.status}</span>}
                </div>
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
                      Repo<span className={styles.srOnly}> for {project.title} on GitHub</span>
                      <ArrowIcon className={styles.arrow} />
                    </a>
                  )}
                  {project.npm && (
                    <a href={`https://www.npmjs.com/package/${project.npm}`}>
                      npm<span className={styles.srOnly}> package {project.title}</span>
                      <ArrowIcon className={styles.arrow} />
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo}>
                      {project.demoLabel ?? "Live demo"}
                      <span className={styles.srOnly}> for {project.title}</span>
                      <ArrowIcon className={styles.arrow} />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="experience"
          className={`${styles.section} ${styles.container}`}
          aria-labelledby="experience-title"
        >
          <SectionHead id="experience-title" index={4} kicker={`Since ${careerStartYear}`}>
            Experience
          </SectionHead>
          <ol className={styles.expList}>
            {EXPERIENCE.map((item) => (
              <li key={item.company} className={styles.expItem}>
                <span className={styles.period}>{item.period}</span>
                <div className={styles.expBody}>
                  <h3 className={styles.expTitle}>{item.company}</h3>
                  <p className={styles.expRole}>{item.title}</p>
                  <ul className={styles.expHighlights}>
                    {item.highlights.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
            {EARLIER_EXPERIENCE.map((item) => (
              <li key={item.company} className={`${styles.expItem} ${styles.expItemEarlier}`}>
                <span className={styles.period}>{item.period}</span>
                <div className={styles.expBody}>
                  <h3 className={styles.expTitle}>
                    {item.company}
                    <span className={styles.expRoleInline}>{item.title}</span>
                  </h3>
                  <p className={styles.expSummary}>{item.highlights[0]}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={`${styles.sectionFoot} ${styles.expFoot}`}>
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

        <section
          id="contact"
          className={`${styles.section} ${styles.container}`}
          aria-labelledby="contact-title"
        >
          <div className={`${styles.surface} ${styles.contact}`}>
            <p className={styles.ornament} aria-hidden="true">
              <span />
            </p>
            <h2 id="contact-title" className={styles.contactEyebrow}>
              Contact
            </h2>
            <p className={styles.contactLine}>
              Hiring for real-time frontend work? <em>Let&rsquo;s talk.</em>
            </p>
            <a
              className={styles.buttonPrimary}
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message me on LinkedIn
              <ArrowIcon className={styles.arrow} />
            </a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <p className={styles.wordmark} aria-hidden="true">
            {PROFILE.name}
          </p>
          <div className={styles.footerInner}>
            <p className={styles.footerCopy}>
              © {new Date().getFullYear()} {PROFILE.name}
            </p>
            <a className={styles.footerCopy} href="#main">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionHead({
  id,
  index,
  kicker,
  children,
}: {
  id: string;
  index: number;
  kicker: string;
  children: React.ReactNode;
}) {
  return (
    <header className={styles.sectionHead}>
      <h2 id={id} className={styles.sectionTitle}>
        <span className={styles.sectionIndex} aria-hidden="true">
          {String(index).padStart(2, "0")}
        </span>
        {children}
      </h2>
      <p className={styles.kicker}>{kicker}</p>
    </header>
  );
}
