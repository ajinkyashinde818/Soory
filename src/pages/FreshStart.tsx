import { useState } from 'react'
import { Sprout } from 'lucide-react'

const choices = [
  { label: 'We Can Talk Again ❤️', message: "Thank you for being open to talking. Let's take things slowly. ❤️" },
  { label: 'I Need Some Time 🌸', message: "That's completely okay. Take all the time you need. I respect your decision. 🌸" },
]

export default function FreshStart() {
  // Only the visible confirmation lives here. Leaving this page unmounts it.
  const [message, setMessage] = useState('')
  return (
    <article className="chapter-content fresh text-center">
      <Sprout size={38} strokeWidth={1.35} className="mx-auto" aria-hidden="true" />
      <h1>Can We Make Things Normal Again? <span>🥺</span></h1>
      <div className="fresh-copy">
        <p>I miss our conversations and the friendship we shared.</p>
        <p>I know things cannot simply become normal because of one apology.</p>
        <p>But if you are comfortable, I would be happy to start talking normally again, slowly and naturally.</p>
        <p>No pressure, Aarya.</p>
        <p>Whatever you decide, I will respect it.</p>
      </div>
      <div className="choices flex flex-wrap items-center justify-center gap-3">
        {choices.map(choice => (
          <button key={choice.label} onClick={() => setMessage(choice.message)}>{choice.label}</button>
        ))}
      </div>
      <p className="confirmation" role="status">{message}</p>
    </article>
  )
}
