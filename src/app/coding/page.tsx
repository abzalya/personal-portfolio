import Link from "next/link";
import { getCvData } from "@/lib/content";
import styles from "./page.module.css";

export default function CodingPage() {
  const cv = getCvData();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.name}>
          Abzal Amirbay
        </Link>
        <nav className={styles.nav}>
          <Link href="/photography" className={styles.navLink}>
            Photography
          </Link>
        </nav>
      </header>

      <div className={styles.content}>
        <h1 className={styles.title}>CV</h1>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Experience</h2>
          {cv.experience.map((job) => (
            <div key={`${job.company}-${job.role}`} className={styles.item}>
              <div className={styles.itemHeader}>
                <h3 className={styles.itemTitle}>
                  {job.role} — {job.company}
                </h3>
                <span className={styles.period}>{job.period}</span>
              </div>
              <p className={styles.itemText}>{job.description}</p>
              <div className={styles.tags}>
                {job.technologies.map((tech) => (
                  <span key={tech} className={styles.tag}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Education</h2>
          {cv.education.map((edu) => (
            <div key={`${edu.institution}-${edu.degree}`} className={styles.item}>
              <div className={styles.itemHeader}>
                <h3 className={styles.itemTitle}>
                  {edu.degree} — {edu.institution}
                </h3>
                <span className={styles.period}>{edu.period}</span>
              </div>
            </div>
          ))}
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Skills</h2>
          <div className={styles.tags}>
            {cv.skills.map((skill) => (
              <span key={skill} className={styles.tag}>
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Projects</h2>
          {cv.projects.map((project) => (
            <div key={project.name} className={styles.item}>
              <h3 className={styles.itemTitle}>
                {project.url !== "#" ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.name} &rarr;
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              <p className={styles.itemText}>{project.description}</p>
              <div className={styles.tags}>
                {project.technologies.map((tech) => (
                  <span key={tech} className={styles.tag}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
