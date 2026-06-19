import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { contactInfo } from '../data/contact'

function GitHubIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function LinkedInIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

const socialLinks = [
  { label: 'GitHub', href: contactInfo.github, Icon: GitHubIcon },
  { label: 'LinkedIn', href: contactInfo.linkedin, Icon: LinkedInIcon },
]

function Contact() {
  const mailto = `mailto:${contactInfo.email}`

  return (
    <section
      id="contact"
      className="bg-page border-t border-black/10 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h2 className="text-4xl font-semibold tracking-tight text-primary md:text-5xl">
            Contact
          </h2>

          <p className="mt-8 text-2xl font-medium leading-snug tracking-tight text-primary md:text-3xl lg:text-4xl">
            {contactInfo.message}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          className="mt-12 space-y-5"
        >
          <a
            href={mailto}
            className="inline-flex items-center justify-center gap-3 text-lg text-primary/80 transition-colors hover:text-cta md:text-xl"
          >
            <Mail className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            <span>{contactInfo.email}</span>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {socialLinks.map(({ label, href, Icon }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base text-primary/70 transition-colors hover:text-cta md:text-lg"
                >
                  <Icon className="h-5 w-5" />
                  <span>{label}</span>
                </a>
              ) : (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 text-base text-primary/70 md:text-lg"
                >
                  <Icon className="h-5 w-5" />
                  <span>{label}</span>
                </span>
              ),
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          className="mt-12"
        >
          <a
            href={mailto}
            className="inline-block rounded-full bg-cta px-8 py-3 text-base font-medium text-white transition-opacity hover:opacity-90"
          >
            Send Email
          </a>
        </motion.div>

        <p className="mt-20 text-sm text-primary/40">
          © {new Date().getFullYear()} Kim Jang Hwan. All rights reserved.
        </p>
      </div>
    </section>
  )
}

export default Contact
