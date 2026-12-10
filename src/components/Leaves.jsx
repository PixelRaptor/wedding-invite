import { useMemo } from 'react'

// Gently falling leaves in the background
export default function Leaves({ count = 14 }) {
  const leaves = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 14,
        duration: 12 + Math.random() * 10,
        size: 14 + Math.random() * 18,
        hue: ['#3f6b4c', '#7fa27f', '#b9cfb2', '#c9b37e'][i % 4],
      })),
    [count],
  )

  return (
    <div className="leaves" aria-hidden="true">
      {leaves.map((l) => (
        <svg
          key={l.id}
          className="leaf"
          viewBox="0 0 24 24"
          width={l.size}
          height={l.size}
          style={{
            left: `${l.left}%`,
            animationDelay: `${l.delay}s`,
            animationDuration: `${l.duration}s`,
          }}
        >
          <path
            fill={l.hue}
            d="M12 2C6 6 4 12 6 18c1 2 3 4 6 4s5-2 6-4c2-6 0-12-6-16zm0 18V6"
          />
          <path stroke="rgba(255,255,255,.45)" strokeWidth="1" fill="none" d="M12 21V6" />
        </svg>
      ))}
    </div>
  )
}
