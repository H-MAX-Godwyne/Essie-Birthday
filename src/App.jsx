
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowDown,
  ArrowRight,
  Heart,
  Sparkles,
  Star,
} from 'lucide-react'

import HomeDecorations from './components/HomeDecorations'
import BirthdayQuiz from './components/BirthdayQuiz'
import MusicPlayer from './components/MusicPlayer'
import BirthdayCelebration from './components/BirthdayCelebration'
import GiftSurprise from './components/GiftSurprise'
import LoveStory from './components/LoveStory'
import BirthdayLetter from './components/BirthdayLetter'
import PhotoGallery from './components/PhotoGallery'
import FloatingHearts from './components/FloatingHearts'

const birthday = new Date(2026, 11, 20, 0, 0, 0)

function getCountdown() {
  const difference = Math.max(0, birthday.getTime() - Date.now())

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isBirthday: difference === 0,
  }
}

// CINEMATIC INTRO
function CinematicIntro({ onEnter }) {
  return (
    <motion.div
      className="cinematic-intro"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: 'blur(12px)',
      }}
      transition={{ duration: 1.2 }}
    >
      <div className="intro-grain" />
      <div className="intro-orb" />

      <motion.div
        className="intro-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.4 }}
      >
        <motion.div
          className="intro-star"
          animate={{ rotate: 360 }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <Sparkles size={23} strokeWidth={1} />
        </motion.div>

        <p className="intro-eyebrow">
          A PERSONAL CELEBRATION
        </p>

        <div className="intro-line" />

        <h1 className="intro-name">
          <span>ESSY HER</span>
        </h1>

        <p className="intro-subtitle">
          A world created just for you.

        </p>
        <p className="intro-subtitle">
          Created with love by Him.
        </p>

        <div className="intro-date">
          <span>20</span>
          <i />
          <span>12</span>
          <i />
          <span>2026</span>
        </div>

        <motion.button
          className="enter-button"
          onClick={onEnter}
          whileHover={{
            scale: 1.04,
            backgroundColor: '#d6bd91',
          }}
          whileTap={{ scale: 0.96 }}
        >
          <span>ENTER YOUR WORLD</span>
          <ArrowRight size={17} />
        </motion.button>

        <p className="intro-footer">
          MADE WITH LOVE, JUST FOR YOU
        </p>
      </motion.div>

      <span className="intro-corner top-left">✧</span>
      <span className="intro-corner top-right">✧</span>
      <span className="intro-corner bottom-left">✧</span>
      <span className="intro-corner bottom-right">✧</span>
    </motion.div>
  )
}

// BIRTHDAY COUNTDOWN
function Countdown() {
  const [time, setTime] = useState(getCountdown)

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getCountdown())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const units = [
    { label: 'DAYS', value: time.days },
    { label: 'HOURS', value: time.hours },
    { label: 'MINUTES', value: time.minutes },
    { label: 'SECONDS', value: time.seconds },
  ]

  return (
    <div className="countdown-wrapper">
      <p className="section-eyebrow">
        THE MOMENT IS APPROACHING
      </p>

      {time.isBirthday ? (
        <h2 className="birthday-now">
          Today is your special day! ✨
        </h2>
      ) : (
        <div className="countdown-grid">
          {units.map((unit) => (
            <div className="countdown-unit" key={unit.label}>
              <span className="countdown-number">
                {String(unit.value).padStart(2, '0')}
              </span>

              <span className="countdown-label">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}

      <p className="countdown-caption">
        Until a day worth celebrating.
      </p>
    </div>
  )
}

// MAIN HOMEPAGE
function HomePage() {
  return (
    <motion.main
      className="homepage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <FloatingHearts />

      {/* Homepage wrapper: balloons decorate the whole homepage */}
      <div className="birthday-homepage">

        {/* NAVIGATION */}
        <nav className="navbar">
          <a className="brand" href="#home">
            <span className="brand-symbol">E.</span>
            <span>ESSY <i>#</i> NONIOT</span>
          </a>

          <div className="nav-links">
            <a href="#home">HOME</a>
            <a href="#countdown">THE DAY</a>
            <a href="#memories">MEMORIES</a>
            <a href="#our-story">OUR STORY</a>
            <a href="#letter">LOVE LETTER</a>
            <a href="#message">A NOTE</a>
            <a href="#surprise">SURPRISE</a>
            <a href="#celebration">CELEBRATE</a>
            <a href="#birthday-quiz">OUR QUIZ</a>
          </div>

          <div className="nav-heart">
            <Heart size={17} strokeWidth={1.3} />
          </div>
        </nav>

        {/* HERO */}
        <section className="hero-section" id="home">
          <div className="hero-background-glow" />

          <div className="hero-decoration hero-decoration-one" />
          <div className="hero-decoration hero-decoration-two" />

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.3 }}
          >
            <div className="hero-label">
              <Star size={12} />
              <span>A CELEBRATION OF YOU</span>
              <Star size={12} />
            </div>

            <p className="hero-pretitle">
              TO SOMEONE EXTRAORDINARY
            </p>

            <h1 className="hero-title">
              A DAY MADE
              <br />
              <span>JUST FOR YOU.</span>
            </h1>

            <div className="hero-divider">
              <span />
              <Sparkles size={16} />
              <span />
            </div>

            <p className="hero-description">
              Some people make the world more beautiful
              simply by being in it. This little world
              is dedicated to one of them.
            </p>

            <div className="hero-date">
              <span>20</span>
              <i>DECEMBER</i>
              <span>2026</span>
            </div>

            <motion.a
              href="#countdown"
              className="discover-button"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
            >
              DISCOVER YOUR SURPRISE
              <ArrowDown size={15} />
            </motion.a>
          </motion.div>

          <motion.div
            className="hero-side-note"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            A LITTLE WORLD OF LOVE
          </motion.div>

          <div className="hero-bottom-note">
            <span>01</span>
            <span className="bottom-line" />
            <span>MADE ESPECIALLY FOR ESSIE</span>
          </div>
        </section>

      </div>

      {/* COUNTDOWN */}
      <section className="countdown-section" id="countdown">
        <div className="section-heading">
          <span className="section-eyebrow">
            MARK YOUR CALENDAR
          </span>

          <h2>
            The countdown to
            <br />
            <span>your special day.</span>
          </h2>

          <p>
            A beautiful moment is worth waiting for.
          </p>
        </div>

        <Countdown />

        <div className="countdown-ornament">
          <Sparkles size={17} />
          <span>20 · 12 · 2026</span>
          <Sparkles size={17} />
        </div>
      </section>

      {/* PHOTO GALLERY */}
      <PhotoGallery />

      {/* LOVE STORY */}
      <LoveStory />

      {/* BIRTHDAY LETTER */}
      <BirthdayLetter />

      {/* GIFT SURPRISE */}
      <GiftSurprise />

      {/* CELEBRATION */}
      <BirthdayCelebration />

      {/* INTERACTIVE QUIZ */}
      <BirthdayQuiz />

      {/* PERSONAL MESSAGE */}
      <section className="message-section" id="message">
        <div className="message-card">
          <div className="message-icon">
            <Heart size={22} strokeWidth={1.2} />
          </div>

          <span className="section-eyebrow">
            A LITTLE SOMETHING FOR YOU
          </span>

          <h2>
            Dear <span>Essie,</span>
          </h2>

          <p>
            This is more than just a birthday website.
            It is a little expression of appreciation,
            affection and all the beautiful things
            that words sometimes struggle to explain.
          </p>

          <p className="message-signature">
            With love, always.
          </p>

          <Heart className="signature-heart" size={18} />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-symbol">E.</div>

        <p>CRAFTED WITH LOVE FOR ESSIE | DOTTIE</p>

        <span>20 DECEMBER 2026</span>
      </footer>

      {/* FLOATING MUSIC CONTROL */}
      <MusicPlayer />

    </motion.main>
  )
}

// APP ENTRY
export default function App() {
  const [entered, setEntered] = useState(false)

  return (
    <AnimatePresence mode="wait">
      {!entered ? (
        <CinematicIntro
          key="cinematic"
          onEnter={() => setEntered(true)}
        />
      ) : (
        <HomePage key="homepage" />
      )}
    </AnimatePresence>
  )
}
