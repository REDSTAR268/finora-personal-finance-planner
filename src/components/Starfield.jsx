
const stars = Array.from({ length: 50 }, (_, index) => ({
  id: index,
  left: (index * 37.7 + 11) % 100,
  top: (index * 61.3 + 7) % 100,
  size: index % 7 === 0 ? 3 : index % 3 === 0 ? 2 : 1,
  delay: -((index * 1.7) % 12),
  duration: 3 + ((index * 13) % 50) / 10,
  falling: index % 6 === 0,
}))

export default function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          className={`star ${star.falling ? 'star-falling' : 'star-twinkle'}`}
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
