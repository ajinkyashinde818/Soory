import LetterCard from '../components/LetterCard'

export default function Apology({ still }: { still: boolean }) {
  return (
    <LetterCard heading="First of all... I'm Sorry 🥺" still={still}>
      <p>Hey Aarya,</p>
      <p>I know I said I didn't want to talk anymore. I know the way I behaved and spoke to you wasn't right.</p>
      <p>I let my emotions control my decisions, and I regret the way I handled everything.</p>
      <p>You didn't deserve those rude words. I should have communicated properly instead of suddenly deciding to stop talking.</p>
      <p>I'm genuinely sorry.</p>
      <p className="ink-emphasis">Mala maaf kar na, Aarya. 🥺</p>
      <p>I cannot change what I said, but I can honestly accept that I made a mistake.</p>
      <p>I never wanted to hurt you or make you feel uncomfortable.</p>
      <p>I'm sorry, truly.</p>
    </LetterCard>
  )
}
