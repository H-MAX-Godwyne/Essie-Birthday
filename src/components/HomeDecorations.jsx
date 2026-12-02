
import { motion, useReducedMotion } from 'motion/react'

const balloons = [
  { left: '3%', color: 'pink', delay: 0, size: 1 },
  { left: '12%', color: 'lavender', delay: 0.7, size: 0.85 },
  { left: '21%', color: 'gold', delay: 1.3, size: 0.75 },
  { right: '3%', color: 'lavender', delay: 0.4, size: 1 },
  { right: '12%', color: 'pink', delay: 1, size: 0.85 },
  { right: '21%', color: 'gold', delay: 1.6, size: 0.75 },
]

export default function HomeDecorations() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="home-decorations" aria-hidden="true">
      <div className="birthday-garland">
        {Array.from({ length: 13 }, (_, i) => (
          <span key={i} />
        ))}
      </div>

      {balloons.map((balloon, index) => (
        <motion.div
          key={index}
          className={`hanging-balloon balloon-${balloon.color}`}
          style={{
            left: balloon.left,
            right: balloon.right,
            '--balloon-scale': balloon.size,
          }}
          animate={reduceMotion ? {} : {
            rotate: [-6, 6, -6],
            y: [0, 10, 0],
          }}
          transition={{
            duration: 4 + index % 3,
            delay: balloon.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="balloon-shape">
            <span className="balloon-highlight" />
          </div>
          <div className="balloon-string" />
        </motion.div>
      ))}

      {!reduceMotion && (
        <>
          <span className="decoration-star star-one">✦</span>
          <span className="decoration-star star-two">✧</span>
          <span className="decoration-star star-three">✦</span>
          <span className="decoration-heart heart-one">♡</span>
          <span className="decoration-heart heart-two">♥</span>
        </>
      )}
    </div>
  )
}
