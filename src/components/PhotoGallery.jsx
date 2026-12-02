
import { motion } from 'motion/react'
import { Heart, Sparkles } from 'lucide-react'

const memories = [
  {
    image: '/photos/essie-1.jpg',
    title: 'A beautiful soul',
    caption: 'Some smiles deserve to be remembered forever.',
  },
  {
    image: '/photos/essie-2.jpg',
    title: 'Simply wonderful',
    caption: 'There is something special about you.',
  },
  {
    image: '/photos/essie-3.jpg',
    title: 'My favourite view',
    caption: 'A little reminder of how beautiful you are.',
  },
  {
    image: '/photos/essie-4.jpg',
    title: 'One of a kind',
    caption: 'There will never be another you.',
  },
]

export default function PhotoGallery() {
  return (
    <section className="gallery-section" id="memories">
      <div className="gallery-heading">
        <span className="section-eyebrow">
          A COLLECTION OF BEAUTIFUL MOMENTS
        </span>

        <h2>
          A little gallery of
          <br />
          <span>someone special.</span>
        </h2>

        <p>
          Every picture tells a story.
          These are just a few reminders of how special you are.
        </p>

        <Sparkles className="gallery-sparkle" size={22} />
      </div>

      <div className="gallery-grid">
        {memories.map((memory, index) => (
          <motion.article
            className={`memory-card memory-card-${index + 1}`}
            key={memory.image}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: index * 0.12,
            }}
            whileHover={{ y: -8 }}
          >
            <div className="memory-image-wrapper">
              <img
                src={memory.image}
                alt={`Essie - ${memory.title}`}
                loading="lazy"
              />

              <div className="memory-image-overlay">
                <Heart size={24} />
              </div>
            </div>

            <div className="memory-caption">
              <h3>{memory.title}</h3>
              <p>{memory.caption}</p>
              <span>0{index + 1}</span>
            </div>
          </motion.article>
        ))}
      </div>

      <p className="gallery-footer">
        <Heart size={14} fill="currentColor" />
        A LITTLE COLLECTION, WITH A LOT OF LOVE
        <Heart size={14} fill="currentColor" />
      </p>
    </section>
  )
}
