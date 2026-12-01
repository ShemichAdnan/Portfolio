import { motion as Motion, useReducedMotion } from 'framer-motion'
import { Coffee, Code2, FileCode, Palette, Code, Terminal, Hash, Figma, Video, Brain } from 'lucide-react'

const skills = [
  { id: 1, name: 'JavaScript', icon: Code, },
  { id: 2, name: 'React', icon: Code2, },
  { id: 3, name: 'Java', icon: Coffee, },
  { id: 4, name: 'CSS', icon: Palette, },
  { id: 5, name: 'HTML', icon: FileCode, },
  { id: 6, name: 'C#', icon: Hash, },
  { id: 7, name: 'TypeScript', icon: Terminal, },
  { id: 8, name: 'C++', icon: Terminal, },
  { id: 9, name: 'C', icon: Terminal, },
  { id: 10, name: 'Figma', icon: Figma, },
  { id: 11, name: 'Video Editing', icon: Video, }
]

const Skills = () => {
  const reduceMotion = useReducedMotion()
  const enter = reduceMotion ? false : { opacity: 0, y: 12 }

  return (
    <section id="skills" className="skills-column-section">
      <div className="skills-column-container">
        <Motion.div
          initial={enter}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="skills-column-header"
        >
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="skills-column-subtitle">
            A comprehensive overview of the technologies and tools I work with to bring ideas to life.
          </p>
        </Motion.div>

        <Motion.div
          className="skills-column-display"
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <div className="skills-brain-hub">
            <div className="skills-brain-wrapper">
              <div className="skills-brain-glow" />
              <div className="skills-brain-core">
                <Brain className="skills-brain-icon" size={64} />
              </div>
            </div>
          </div>

          {skills.map((skill, index) => {
            const isLeft = index % 2 === 0
            const row = Math.floor(index / 2)
            const Icon = skill.icon

            return (
              <Motion.div
                key={skill.id}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.25, delay: row * 0.035 }}
                className="skills-column-item"
                style={{ '--skill-x': isLeft ? '-280px' : '280px', '--skill-y': `${row * 110 - 242.5}px` }}
              >
                <div className="skills-column-card">
                  <div className="skills-column-content">
                    <div className="skills-column-icon-wrapper">
                      <Icon className="skills-column-icon" size={20} />
                    </div>
                    <p className="skills-column-name">{skill.name}</p>
                  </div>
                </div>
              </Motion.div>
            )
          })}
        </Motion.div>

        <Motion.div
          initial={enter}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="skills-column-footer"
        >
          <div className="skills-footer-card">
            <h3 className="skills-footer-title">Always Learning & Growing</h3>
            <p className="skills-footer-text">
              I'm constantly expanding my skill set and staying up-to-date with the latest technologies
              and best practices. 
            </p>
          </div>
        </Motion.div>
      </div>
    </section>
  )
}

export default Skills
