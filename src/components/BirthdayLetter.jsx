import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Heart, Mail, Sparkles, X } from 'lucide-react'

export default function BirthdayLetter() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section className="letter-section" id="letter">
      <div className="letter-heading">
        <span className="section-eyebrow">SOMETHING FROM MY HEART</span>
        <h2>A little letter <span>for you.</span></h2>
        <p>Some things are better expressed in a letter. This one is yours, Essie.</p>
      </div>

      <motion.button
        type="button"
        className="envelope"
        onClick={() => setIsOpen(true)}
        whileHover={{ y: -8, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        aria-label="Open your birthday letter"
      >
        <span className="envelope-flap" />
        <span className="envelope-paper">
          <Heart size={30} fill="currentColor" />
          <span>A LETTER FOR ESSIE</span>
          <small>With love, always</small>
        </span>
        <span className="envelope-front">
          <Heart size={27} fill="currentColor" />
        </span>
      </motion.button>

      <p className="letter-instruction">
        <Mail size={15} /> TAP THE ENVELOPE TO OPEN YOUR LETTER
      </p>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="letter-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.article
              className="letter-paper"
              initial={{ opacity: 0, y: 35, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="letter-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close letter"
              >
                <X size={20} />
              </button>

              <Sparkles className="letter-sparkle" size={23} />
              <span className="letter-date">20 DECEMBER 2026</span>

              <h3>My dearest Essie,</h3>

              <p>
                Today is all about you — your smile, your beautiful heart,
                and the wonderful person you are. I hope this new chapter
                brings you happiness, peace, growth and countless reasons
                to smile.
              </p>

              <p>
                Thank you for being someone special in my life. I hope you
                always remember how valuable you are and how much you
                deserve beautiful things.
              </p>

              <p>
                May your dreams keep growing, may your days be filled with
                joy, and may this birthday be the beginning of an amazing
                year.
              </p>

              <p className="letter-wish">
                Happy birthday, my beautiful Dottie. ❤️
              </p>

              <div className="letter-signature">
                With love,
                <strong>Yours, always ♡</strong>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}