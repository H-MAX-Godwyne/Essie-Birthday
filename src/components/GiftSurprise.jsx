
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Gift, Heart, Sparkles, Star } from 'lucide-react'

export default function GiftSurprise() {
  const [opened, setOpened] = useState(false)

  return (
    <section className="gift-section" id="surprise">
      <div className="gift-heading">
        <span className="section-eyebrow">A LITTLE SOMETHING FOR YOU</span>
        <h2>One more <span>surprise.</span></h2>
        <p>
          Every birthday deserves a little magic.
          There is something waiting just for you.
        </p>
      </div>

      <div className="gift-stage">
        <AnimatePresence>
          {!opened && (
            <motion.div
              className="gift-decoration"
              animate={{ y: [0, -12, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Star size={20} />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          className={`gift-box ${opened ? 'gift-box-opened' : ''}`}
          onClick={() => setOpened(true)}
          disabled={opened}
          whileHover={!opened ? { scale: 1.06, y: -8 } : {}}
          whileTap={!opened ? { scale: 0.96 } : {}}
          aria-label="Open your birthday surprise"
        >
          <AnimatePresence>
            {!opened && (
              <motion.span
                className="gift-lid"
                exit={{
                  y: -110,
                  rotate: -18,
                  opacity: 0,
                  transition: { duration: 0.55 },
                }}
              >
                <span className="gift-bow" />
              </motion.span>
            )}
          </AnimatePresence>

          <span className="gift-body">
            <span className="gift-ribbon-vertical" />
            <span className="gift-ribbon-horizontal" />
            <Gift className="gift-icon" size={32} />
          </span>
        </motion.button>

        <p className="gift-instruction">
          {opened ? 'YOUR SURPRISE IS HERE ♡' : 'TAP TO OPEN YOUR GIFT'}
        </p>

        <AnimatePresence>
          {opened && (
            <motion.div
              className="gift-reveal"
              initial={{ opacity: 0, y: 35, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.45, duration: 0.7 }}
            >
              <motion.div
                className="gift-reveal-icon"
                animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.12, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                <Heart size={35} fill="currentColor" />
              </motion.div>

              <span className="section-eyebrow">A WISH JUST FOR YOU</span>

              <h3>Happy Birthday, <span>Essie!</span></h3>

              <p>
                May life surprise you with beautiful opportunities,
                genuine happiness, endless blessings and everything
                your heart has been wishing for.
              </p>

              <p className="gift-final-message">
                Never stop being the wonderful person you are.
                You deserve the very best. ❤️
              </p>

              <div className="gift-signature">
                <Sparkles size={16} />
                <span>MADE WITH LOVE, JUST FOR YOU</span>
                <Sparkles size={16} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {opened && (
        <motion.div
          className="gift-reset"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <button type="button" onClick={() => setOpened(false)}>
            Close surprise
          </button>
        </motion.div>
      )}
    </section>
  )
}
