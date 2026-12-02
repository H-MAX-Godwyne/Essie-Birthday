
import { motion, useReducedMotion } from 'motion/react'

const hearts = Array.from({ length: 12 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 8) % 96}%`,
  delay: (index % 6) * 1.2,
  duration: 9 + (index % 5) * 2,
  size: 12 + (index % 4) * 5,
}))

export default function FloatingHearts() {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) return null

  return (
    <div className="floating-hearts" aria-hidden="true">
      {hearts.map((heart) => (
        <motion.span
          key={heart.id}
          className="floating-heart"
          style={{
            left: heart.left,
            fontSize: heart.size,
          }}
          initial={{
            y: '105vh',
            opacity: 0,
            rotate: -15,
          }}
          animate={{
            y: '-15vh',
            opacity: [0, 0.5, 0.5, 0],
            rotate: [0, 25, -20, 10],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {heart.id % 3 === 0 ? '♡' : '♥'}
        </motion.span>
      ))}
    </div>
  )
}
