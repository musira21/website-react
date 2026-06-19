import { motion } from 'framer-motion'
import profilePhoto from '../assets/images/profile.jpg'
import { scrollToSection } from '../utils/scroll'

function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-page px-6 py-24 md:py-32"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-10"
        >
          <img
            src={profilePhoto}
            alt="Kim Jang Hwan"
            width={160}
            height={160}
            fetchPriority="high"
            className="h-36 w-36 rounded-full object-cover md:h-40 md:w-40"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          className="text-5xl font-semibold tracking-tight text-primary md:text-6xl lg:text-7xl"
        >
          Kim Jang Hwan
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          className="mt-6 space-y-1"
        >
          <p className="text-xl text-primary/80 md:text-2xl">IT Project Manager</p>
          <p className="text-xl text-primary/80 md:text-2xl">Smart Factory Consultant</p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-primary/60 md:text-xl"
        >
          35 Years of Experience in MES, ERP and Enterprise Transformation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className="rounded-full bg-cta px-8 py-3 text-base font-medium text-white transition-opacity hover:opacity-90"
          >
            View Projects
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="rounded-full border border-primary/20 px-8 py-3 text-base font-medium text-primary transition-colors hover:bg-surface"
          >
            Contact Me
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
