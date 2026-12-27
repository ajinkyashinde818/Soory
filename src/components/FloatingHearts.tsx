import { Heart } from 'lucide-react'

const hearts = [
  [14, 33, 15], [84, 50, 19], [24, 68, 10], [72, 25, 13], [7, 58, 10], [90, 19, 11],
]

export default function FloatingHearts() {
  return (
    <div className="floating-hearts">
      {hearts.map(([x, y, size], i) =>
        <Heart key={i} size={size} fill="currentColor" stroke="none"
          style={{ left: x + '%', top: y + '%', animationDelay: -i * 2.7 + 's' }} />
      )}
      {Array.from({ length: 24 }, (_, i) => (
        <span className="pollen" key={i}
          style={{ left: (i * 43 + 7) % 97 + '%', top: (i * 31 + 12) % 92 + '%',
            animationDelay: -i * 0.55 + 's' }} />
      ))}
    </div>
  )
}
