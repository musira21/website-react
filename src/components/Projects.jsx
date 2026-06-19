import { motion } from 'framer-motion'
import { projects } from '../data/projects'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

const detailFields = [
  { key: 'role', label: 'Role' },
  { key: 'scope', label: 'Scope' },
  { key: 'outcome', label: 'Outcome' },
]

function Projects() {
  return (
    <section
      id="projects"
      className="bg-page border-t border-black/10 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-16 text-center md:mb-20"
        >
          <h2 className="text-4xl font-semibold tracking-tight text-primary md:text-5xl">
            Selected Projects
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary/60">
            Representative engagements across MES, ERP, and enterprise integration.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-6"
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={cardVariants}
              className="rounded-2xl bg-surface px-8 py-8 md:px-10 md:py-10"
            >
              <h3 className="text-2xl font-semibold tracking-tight text-primary md:text-3xl">
                {project.title}
              </h3>

              <dl className="mt-6 space-y-4">
                {detailFields.map(({ key, label }) => (
                  <div key={key} className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-4">
                    <dt className="text-sm font-medium uppercase tracking-wide text-primary/50">
                      {label}
                    </dt>
                    <dd className="text-base leading-relaxed text-primary/80 md:text-lg">
                      {project[key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
