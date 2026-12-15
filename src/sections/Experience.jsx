import experience from '../data/experience.js'
import { Reveal } from '../components/Reveal.jsx'
import styles from './Experience.module.css'

export function Experience() {
  return (
    <section id="experience" className={`${styles.section} container-wide`}>
      <Reveal>
        <h2 className="section-title">
          <span>03</span>
          Experience
        </h2>
      </Reveal>

      <div>
        {experience.map((role) => (
          <Reveal key={role.company}>
            <article className={styles.entry}>
              <p className={styles.dates}>
                {role.start} — {role.end ?? 'Present'}
              </p>
              <div>
                <h3 className={styles.company}>
                  {role.url ? (
                    <a href={role.url} target="_blank" rel="noreferrer">
                      {role.company} ↗
                    </a>
                  ) : (
                    role.company
                  )}
                </h3>
                <p className={styles.role}>{role.role}</p>
              </div>
              <div className={styles.details}>
                {role.details.map((detail) => (
                  <p key={detail}>{detail}</p>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
