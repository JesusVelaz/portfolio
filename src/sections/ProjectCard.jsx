import { Link } from 'react-router-dom'
import styles from './ProjectCard.module.css'

export function ProjectCard({ project }) {
  return (
    <article className={styles.card}>
      {/* Decorative: the title link below names the project and covers the card. */}
      <div className={styles.shot}>
        <img
          src={project.thumb}
          alt=""
          loading="lazy"
          style={{ objectPosition: project.thumbPosition }}
        />
      </div>

      <p className={styles.meta}>
        {project.role} · {project.year}
      </p>
      <div className={styles.titleRow}>
        {/* The card's only link. Its ::after covers the whole card, which is
            what makes the screenshot and the text clickable too. */}
        <h3 className={styles.title}>
          <Link to={`/work/${project.slug}`} className={styles.titleLink}>
            {project.title}
          </Link>
        </h3>
        <svg
          className={styles.arrow}
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <path d="M4 12h16m-7-7 7 7-7 7" />
        </svg>
      </div>
      <p className={styles.summary}>{project.summary}</p>
    </article>
  )
}
