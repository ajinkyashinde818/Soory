import { Flower2, HandHeart, HeartHandshake, MessagesSquare } from 'lucide-react'
import { motion } from 'framer-motion'

const notes = [
  { title: "I'm Sorry", Icon: HandHeart, text: 'I regret the way I spoke to you. I should have been more thoughtful.' },
  { title: 'I Respect You', Icon: HeartHandshake, text: 'Your feelings and decisions matter. I will respect your boundaries.' },
  { title: 'I Value Our Friendship', Icon: MessagesSquare, text: 'I genuinely enjoyed our conversations, jokes, study discussions and little moments.' },
  { title: 'No Expectations', Icon: Flower2, text: "You don't owe me anything. Not forgiveness, not a reply, and not another chance." },
]

export default function Friendship({ still }: { still: boolean }) {
  return (
    <article className="chapter-content friendship">
      <h1>Some Things I Should Have Said Earlier</h1>
      <div className="notes grid sm:grid-cols-2">
        {notes.map(({ Icon, title, text }, i) =>
          <motion.section key={title}
            initial={still ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: still ? 0 : 0.45, delay: still ? 0 : i * 0.11 }}>
            <div className="note">
              <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          </motion.section>
        )}
      </div>
    </article>
  )
}
