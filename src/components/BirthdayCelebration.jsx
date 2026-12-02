
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Heart, PartyPopper, Sparkles, Star } from 'lucide-react'

const confetti = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  left: `${(index * 29 + 7) % 100}%`,
  delay: (index % 9) * 0.12,
  duration: 2.5 + (index % 5) * 0.5,
  rotation: index * 47,
  size: 7 + (index % 5) * 2,
}))

export default function BirthdayCelebration() {
  const [celebrating, setCelebrating] = useState(false)

  return (
    <section className="celebration-section" id="celebration">
      <div className="celebration-content">
        <span className="section-eyebrow">TODAY IS YOUR MOMENT</span>

        <motion.div
          className="celebration-icon"
          animate={{ rotate: [0, -10, 10, -5, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <PartyPopper size={42} />
        </motion.div>

        <h2>
          It's your time to <span>shine, Essie.</span>
        </h2>

        <p>
          One beautiful soul. One special day. A thousand reasons
          to celebrate. This moment belongs to you.
        </p>

        <motion.button
          type="button"
          className="celebration-button"
          onClick={() => setCelebrating(true)}
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.96 }}
        >
          <Sparkles size={17} />
          LET'S CELEBRATE
          <Heart size={16} fill="currentColor" />
        </motion.button>

        <AnimatePresence>
          {celebrating && (
            <motion.div
              className="celebration-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {confetti.map((piece) => (
                <motion.span
                  key={piece.id}
                  className="celebration-confetti"
                  style={{
                    left: piece.left,
                    width: piece.size,
                    height: piece.size * 1.5,
                  }}
                  initial={{
                    y: '-10vh',
                    opacity: 1,
                    rotate: 0,
                  }}
                  animate={{
                    y: '110vh',
                    opacity: [1, 1, 0],
                    rotate: piece.rotation + 360,
                  }}
                  transition={{
                    duration: piece.duration,
                    delay: piece.delay,
                    ease: 'linear',
                  }}
                />
              ))}

              <motion.div
                className="celebration-card"
                initial={{ opacity: 0, scale: 0.75, y: 35 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <div className="celebration-stars">
                  <Star size={19} />
                  <Sparkles size={27} />
                  <Star size={19} />
                </div>

                <Heart
                  className="celebration-heart"
                  size={42}
                  fill="currentColor"
                />

                <span className="section-eyebrow">
                  A DAY MADE JUST FOR YOU
                </span>

                <h3>Happy Birthday!</h3>
                <h4>ESSIE | DOTTIE</h4>

                <p>
                  May your smile never fade, your dreams never stop
                  growing and your heart always find reasons to be happy.
                </p>

                <p className="celebration-final">
                  You are one of a kind. Keep shining, beautiful! ❤️
                </p>

                <button
                  type="button"
                  className="celebration-close"
                  onClick={() => setCelebrating(false)}
                >
                  KEEP THE MEMORIES ♡
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
