import { useEffect, useRef } from 'react'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from 'framer-motion'
import { snapshotStats } from '../data/snapshot'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

function CountUp({ value, suffix = '+' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const count = useMotionValue(0)
  const display = useTransform(count, (latest) => Math.round(latest))

  useEffect(() => {
    if (!isInView) return

    const controls = animate(count, value, {
      duration: 2,
      ease: 'easeOut',
    })

    return () => controls.stop()
  }, [isInView, count, value])

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <motion.span>{display}</motion.span>
      <span>{suffix}</span>
    </span>
  )
}

function Snapshot() {
  return (
    <section
      id="snapshot"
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
            Snapshot
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary/60">
            A track record built over decades of manufacturing IT leadership.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-6"
        >
          {snapshotStats.map(({ label, value, suffix, unit }) => (
            <motion.div
              key={label}
              variants={itemVariants}
              className="text-center"
            >
              <p className="text-5xl font-semibold tracking-tight text-primary md:text-6xl lg:text-7xl">
                <CountUp value={value} suffix={suffix} />
                {unit && (
                  <span className="ml-2 text-2xl font-medium text-primary/70 md:text-3xl">
                    {unit}
                  </span>
                )}
              </p>
              <p className="mt-4 text-base font-medium uppercase tracking-wide text-primary/50 md:text-lg">
                {label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Snapshot
