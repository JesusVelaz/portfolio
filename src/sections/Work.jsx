import projects from '../data/projects.js'
import { Reveal } from '../components/Reveal.jsx'
import { ProjectCard } from './ProjectCard.jsx'
import styles from './Work.module.css'

export function Work() {
  return (
    <section id="work" className={`${styles.section} container-wide`}>
      <Reveal>
        <h2 className="section-title">
          <span>01</span>
          Work & independent projects
        </h2>
      </Reveal>

      <ul className={styles.list}>
        {projects.map((project, i) => (
          <Reveal as="li" key={project.slug} delay={(i % 2) * 0.06}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
