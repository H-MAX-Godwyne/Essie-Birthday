
import { motion } from 'motion/react'
import { Heart, Sparkles } from 'lucide-react'

const moments = [
  {
    date: '2022',
    title: 'The First Glimpse',
    description:
      'I had seen you back in 2022, but we had never spoken. Little did I know that someone I had only seen from a distance would eventually become such a special part of my story.',
    icon: '♡',
  },
  {
    date: 'OCTOBER 2025',
    title: 'The Day at TULWET',
    description:
      'And then came TULWET Hill. A certain quiet and silent place where our paths finally crossed. You were there with your friend Dorah, while my cousin Duncan ended up talking with her. It may have seemed like an ordinary meetup, but to me, it became a moment worth remembering.',
    icon: '✦',
  },
  {
    date: 'OCTOBER 2025',
    title: 'A Story Begins',
    description:
      'After seeing you since 2022 without ever speaking, October 2025 finally gave me the chance to meet you. Sometimes life takes its time bringing two people into the same moment.',
    icon: '♡',
  },
  {
    date: '20 DECEMBER 2026',
    title: 'Celebrating You',
    description:
      'Today, I celebrate the beautiful person you are. From that quiet place at TULWET to this special birthday, I am glad our paths finally crossed, Essie.',
    icon: '♥',
  },
]

export default function LoveStory() {
  return (
    <section className="love-story-section" id="our-story">
      <div className="story-heading">
        <span className="section-eyebrow">
          IT ALL STARTED AT TULWET
        </span>

        <h2>Our little <span>story.</span></h2>

        <p>
          Years of seeing you from a distance, one quiet meeting,
          and a story that finally had its beginning.
        </p>

        <Sparkles className="story-sparkle" size={22} />
      </div>

      <div className="story-timeline">
        {moments.map((moment, index) => (
          <motion.article
            className={`story-item ${
              index % 2 === 0 ? 'story-left' : 'story-right'
            }`}
            key={moment.title}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: index * 0.12 }}
          >
            <div className="story-card">
              <span className="story-date">{moment.date}</span>
              <h3>{moment.title}</h3>
              <p>{moment.description}</p>
            </div>

            <div className="story-marker">{moment.icon}</div>
          </motion.article>
        ))}
      </div>

      <div className="story-special-note">
        <Heart size={20} fill="currentColor" />
        <p>
          "Who would have thought that a quiet place called TULWET
          would become part of a story I would always want to remember?"
        </p>
        <span>— A MEMORY FOR ESSIE</span>
      </div>
    </section>
  )
}
