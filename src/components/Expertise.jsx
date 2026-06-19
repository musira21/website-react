import { motion } from 'framer-motion'
import { expertiseAreas } from '../data/expertise'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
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

function Expertise() {
  return (
    <section
      id="expertise"
      className="bg-surface border-t border-black/10 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-16 text-center md:mb-20"
        >
          <h2 className="text-4xl font-semibold tracking-tight text-primary md:text-5xl">
            Expertise
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary/60">
            Core capabilities across manufacturing IT and enterprise transformation.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {expertiseAreas.map(({ title, description, Icon }) => (
            <motion.article
              key={title}
              variants={cardVariants}
              className="flex flex-col items-center rounded-2xl bg-page px-8 py-10 text-center shadow-sm"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-surface">
                <Icon className="h-7 w-7 text-primary" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-primary md:text-2xl">
                {title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-primary/60">{description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Expertise
