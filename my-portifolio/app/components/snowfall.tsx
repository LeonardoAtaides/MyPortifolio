"use client"

import { useEffect, useState } from "react"

interface Snowflake {
  id: number
  left: number
  size: number
  fallDuration: number
  fallDelay: number
  swayDuration: number
  opacity: number
}

function isChristmasSeason(date: Date) {
  return date.getMonth() === 11 && date.getDate() <= 26
}

export default function Snowfall() {
  const [flakes, setFlakes] = useState<Snowflake[] | null>(null)

  useEffect(() => {
    if (!isChristmasSeason(new Date())) return

    const count = 6
    const columnWidth = 100 / count

    setFlakes(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: i * columnWidth + Math.random() * columnWidth,
        size: 14 + Math.random() * 14,
        fallDuration: 9 + Math.random() * 10,
        fallDelay: Math.random() * -18,
        swayDuration: 3 + Math.random() * 4,
        opacity: 0.5 + Math.random() * 0.5,
      }))
    )
  }, [])

  if (!flakes) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[999] overflow-hidden">
      {flakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake-fall absolute top-[-10vh]"
          style={{
            left: `${flake.left}vw`,
            animationDuration: `${flake.fallDuration}s`,
            animationDelay: `${flake.fallDelay}s`,
          }}
        >
          <div
            className="snowflake-sway"
            style={{ animationDuration: `${flake.swayDuration}s` }}
          >
            <span
              style={{
                display: "block",
                fontSize: flake.size,
                lineHeight: 1,
                color: "#9fe3ff",
                opacity: flake.opacity,
                textShadow: "0 0 6px rgba(159,227,255,0.9)",
              }}
            >
              ❄
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
