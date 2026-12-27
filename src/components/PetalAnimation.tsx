const positions = [8, 27, 78, 92, 21, 67, 34, 85, 12, 59, 44, 74]

export default function PetalAnimation() {
  return (
    <div className="petals">
      {positions.map((x, i) => (
        <span key={i} style={{
          left: x + '%',
          width: 10 + i % 4 * 3 + 'px',
          animationDelay: -((i * 7 + 4) % 20) + 's',
          animationDuration: 18 + i % 5 * 2 + 's',
        }} />
      ))}
    </div>
  )
}
