import LetterCard from '../components/LetterCard'

export default function FinalLetter({ still }: { still: boolean }) {
  return (
    <LetterCard heading="One Last Thing..." still={still} final>
      <p>Aarya,</p>
      <p>I'm genuinely sorry for my behaviour.</p>
      <p className="ink-emphasis">Mala maaf kar na. <span lang="mr">मनापासून</span> sorry. 🥺</p>
      <p>I know I made a mistake, and I don't want to hide behind my emotions.</p>
      <p>Thank you for the conversations, laughs, little moments and kindness you shared.</p>
      <p>I hope you always stay happy, keep smiling, and achieve everything you dream of.</p>
      <p>I wanted to say sorry properly, and that's why I made this little website.</p>
      <p>Take care of yourself.</p>
      <p className="signature">— From someone who genuinely wishes you well. ❤️</p>
    </LetterCard>
  )
}
