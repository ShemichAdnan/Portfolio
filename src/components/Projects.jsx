import { useCallback, useEffect, useRef, useState } from 'react'
import { animate, motion as Motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import calculatorAppImg from '../assets/calculatorApp.png'
import ECOllectImg from '../assets/ECOllect.webp'
import ASHEImg from '../assets/ASHE.png'
import LEAPImg from '../assets/LEAP.png'

const projectsData = [
  {
    id: 1,
    title: 'ECOllect',
    description: 'ECOllect is a mobile application designed to encourage community participation in environmental clean-up actions through a point-based reward system. Users can sign up for eco-actions, track events on a map, earn points for participation, and redeem them for sponsored rewards.',
    image: ECOllectImg,
    github: 'https://github.com/ShemichAdnan/ECOllect',
    demo: null,
    tags: ['.NET MAUI', 'C#', 'Google Maps API', 'Firebase'],
    inProgress: false
  },
  {
    id: 2,
    title: 'ASHE',
    description: 'Anonymous Self Help Experience is a calming web app that helps users explore what a psychotherapy session feels like through interactive exercises, AI-guided conversations, and therapy-inspired cards — all designed to reduce stigma and build comfort before talking to a real therapist.',
    image: ASHEImg,
    github: 'https://github.com/hodzicmirza/mindTech',
    demo: 'https://mind-tech-eight.vercel.app/',
    tags: ['React', 'Tailwind', 'OpenRouter'],
    inProgress: false
  },
  {
    id: 3,
    title: 'LEAP',
    description: 'This app connects people who want to learn something new with those who can teach it. Whether you’re looking for an instructor or want to offer your own tutoring services, the platform makes it easy to connect, browse profiles, and quickly find the ideal mentor or student.',
    image: LEAPImg,
    github: 'https://github.com/ShemichAdnan/LessonsPlatform',
    demo: null,
    tags: ['TypeScript', 'Node.js', 'Express', 'MySQL'],
    inProgress: false
  },
  {
    id: 4,
    title: 'Calculator App',
    description: 'This is a simple Calculator application built using C# and .NET MAUI. The app provides basic arithmetic operations and additional features to enhance user experience.',
    image: calculatorAppImg,
    github: 'https://github.com/ShemichAdnan/CalculatorApp',
    demo: null,
    tags: ['C#', '.NET MAUI'],
    inProgress: false
  }
]

const totalProjects = projectsData.length
const extendedProjects = [...projectsData, ...projectsData, ...projectsData]
const getProjectIndex = (slot) => ((slot % totalProjects) + totalProjects) % totalProjects

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [cardStep, setCardStep] = useState(0)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const isInView = useInView(viewportRef)
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(0)

  useEffect(() => {
    const track = trackRef.current
    const [first, second] = track.children
    let previousStep = 0
    const observer = new ResizeObserver(() => {
      const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left
      if (step <= 0 || Math.abs(step - previousStep) < 0.01) return

      const index = previousStep ? getProjectIndex(Math.round(-x.get() / previousStep)) : 0
      x.stop()
      x.jump(-(totalProjects + index) * step)
      previousStep = step
      setCardStep(step)
      setCurrentIndex(index)
    })
    observer.observe(first)
    observer.observe(track)
    return () => {
      observer.disconnect()
      x.stop()
    }
  }, [x])

  const snapTo = useCallback((slot) => {
    if (!cardStep) return

    const index = getProjectIndex(slot)
    setCurrentIndex(index)
    animate(x, -slot * cardStep, {
      duration: reduceMotion ? 0 : 0.35,
      ease: [0.25, 0.1, 0.25, 1],
      onComplete: () => {
        const middleSlot = totalProjects + index
        if (slot !== middleSlot) x.jump(-middleSlot * cardStep)
      },
    })
  }, [cardStep, reduceMotion, x])

  useEffect(() => {
    if (!cardStep || !isInView || isHovered || hasFocus || isDragging || reduceMotion) return

    const timer = window.setInterval(() => {
      if (!document.hidden && !x.isAnimating()) {
        snapTo(Math.round(-x.get() / cardStep) + 1)
      }
    }, 3500)
    return () => window.clearInterval(timer)
  }, [cardStep, currentIndex, hasFocus, isDragging, isHovered, isInView, reduceMotion, snapTo, x])

  const handleDragEnd = () => {
    setIsDragging(false)
    if (cardStep) snapTo(Math.round(-x.get() / cardStep))
  }

  const goToProject = (index) => {
    if (!cardStep) return

    const position = -x.get() / cardStep
    const slots = index === 0 ? [0, totalProjects, 2 * totalProjects] : [index, totalProjects + index]
    const nearestSlot = slots.reduce((nearest, slot) =>
      Math.abs(slot - position) < Math.abs(nearest - position) ? slot : nearest
    )
    snapTo(nearestSlot)
  }

  return (
    <section id="projects" className="section projects-carousel">
      <div
        className="projects-container"
        onFocus={() => setHasFocus(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false)
        }}
      >
        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="projects-header"
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="projects-subtitle">
            Here are some of my recent projects that showcase my skills and experience in web development.
          </p>
        </Motion.div>

        <div
          className="carousel-wrapper"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="carousel-container" ref={viewportRef}>
            <Motion.div
              ref={trackRef}
              drag={cardStep ? 'x' : false}
              dragConstraints={{
                left: -2 * totalProjects * cardStep,
                right: 0,
              }}
              dragElastic={0}
              dragMomentum={false}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={handleDragEnd}
              onPointerUp={() => {
                if (!cardStep || isDragging || x.isAnimating()) return
                const position = -x.get() / cardStep
                if (Math.abs(position - Math.round(position)) > 0.01) snapTo(Math.round(position))
              }}
              style={{ x }}
              className={`carousel-track${isDragging ? ' is-dragging' : ''}`}
            >
              {extendedProjects.map((project, index) => {
                const isCopy = index < totalProjects || index >= 2 * totalProjects
                const focusProject = (event) => {
                  if (event.target.matches(':focus-visible')) snapTo(index)
                }

                return (
                  <div
                    key={`${project.id}-${index}`}
                    className="carousel-card"
                    aria-hidden={isCopy}
                  >
                    <article className="project-card-carousel">
                      <div className="project-image-wrapper">
                        <img className="project-image" src={project.image} alt="" loading="lazy" decoding="async" draggable={false} />
                        <div className="project-image-gradient" />
                        {project.inProgress && (
                          <div className="project-status-badge">
                            In Progress
                          </div>
                        )}

                        <div className="project-hover-links" onFocus={focusProject}>
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              draggable={false}
                              tabIndex={isCopy ? -1 : undefined}
                              className="project-link-icon"
                              aria-label="View on GitHub"
                            >
                              <Github size={24} />
                            </a>
                          )}
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer"
                              draggable={false}
                              tabIndex={isCopy ? -1 : undefined}
                              className="project-link-icon"
                              aria-label="View demo"
                            >
                              <ExternalLink size={24} />
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="project-card-content">
                        <h3 className="project-card-title">{project.title}</h3>
                        <p className="project-card-description">{project.description}</p>
                        <div className="project-tags">
                          {project.tags.map((tag) => (
                            <span key={tag} className="project-tag">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </article>
                  </div>
                )
              })}
            </Motion.div>
          </div>
        </div>

        <div className="carousel-dots">
          {projectsData.map((project, index) => {
            const isActive = currentIndex === index
            return (
              <Motion.button
                key={project.id}
                onClick={() => goToProject(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="carousel-dot-wrapper"
                aria-label={`Go to ${project.title}`}
                aria-current={isActive ? 'true' : undefined}
              >
                <div className={`carousel-dot ${isActive ? 'active' : ''}`} />
                {isActive && (
                  <Motion.div
                    layoutId="activeDot"
                    className="carousel-dot-glow"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Motion.button>
            )
          })}
        </div>

        <div className="carousel-hint">
          <p>Drag to explore • Click dots to jump • Hover to pause</p>
        </div>
      </div>
    </section>
  )
}

export default Projects
