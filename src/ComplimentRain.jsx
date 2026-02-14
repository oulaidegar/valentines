
import { useState, useEffect, useRef } from 'react'
import './Games.css'

const COMPLIMENTS = [
    "Your kindness ❤️",
    "Your diplomacy 🤝",
    "Your maturity 😌",
    "Your intelligence 🧠",
    "Your empathy 🫂",
    "Your creativity 🎨",
    "Your nails 💅",
    "Your writing ✍️",
    "Your sensitivity 🌸",
    "Your laugh 😂",
    "Your smile 😊",
    "Your style 👗",
    "Your patience 🕊️",
    "Your generosity 🎁",
    "Your passion 🔥"
]

const EMOJIS = ["❤️", "💖", "💘", "💝", "💕", "💞"]

function ComplimentRain({ onBack }) {
    const [score, setScore] = useState(0)
    const [compliment, setCompliment] = useState(null)
    const bucketRef = useRef(null)
    const gameAreaRef = useRef(null)
    const [hearts, setHearts] = useState([])
    const [bucketX, setBucketX] = useState(50) // Percentage

    // Move bucket with mouse/touch
    const handleMove = (e) => {
        if (!gameAreaRef.current) return
        const rect = gameAreaRef.current.getBoundingClientRect()
        const clientX = e.touches ? e.touches[0].clientX : e.clientX
        const relativeX = clientX - rect.left
        const percentage = Math.max(0, Math.min(100, (relativeX / rect.width) * 100))
        setBucketX(percentage)
    }

    // Game Loop
    useEffect(() => {
        const interval = setInterval(() => {
            // Spawn heart
            if (Math.random() > 0.9) { // 10% chance per tick
                setHearts(prev => [...prev, {
                    id: Date.now() + Math.random(),
                    x: Math.random() * 90 + 5, // 5-95%
                    y: -10,
                    speed: Math.random() * 0.5 + 0.5,
                    emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
                }])
            }

            // Move hearts
            setHearts(prev => prev.map(h => ({ ...h, y: h.y + h.speed })).filter(h => h.y < 110))
        }, 20)

        return () => clearInterval(interval)
    }, [])

    // Collision Detection
    useEffect(() => {
        setHearts(prev => {
            const kept = []
            let caught = false
            prev.forEach(h => {
                // Simple collision: if heart is near bottom and within bucket range
                if (h.y > 85 && h.y < 95 && Math.abs(h.x - bucketX) < 10) {
                    caught = true
                    // Show compliment
                    setCompliment({
                        text: COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)],
                        id: Date.now()
                    })
                    setScore(s => s + 1)
                } else {
                    kept.push(h)
                }
            })
            return kept
        })
    }, [bucketX, hearts]) // optimization needed for production but ok for MVP

    // Auto-hide compliment
    useEffect(() => {
        if (compliment) {
            const timer = setTimeout(() => setCompliment(null), 2000)
            return () => clearTimeout(timer)
        }
    }, [compliment])

    return (
        <div
            className="game-container rain-game"
            ref={gameAreaRef}
            onMouseMove={handleMove}
            onTouchMove={handleMove}
        >
            <button className="back-btn" onClick={onBack}>← Back</button>
            <div className="score">Score: {score}</div>

            {hearts.map(h => (
                <div
                    key={h.id}
                    className="heart"
                    style={{ left: `${h.x}% `, top: `${h.y}% ` }}
                >
                    {h.emoji}
                </div>
            ))}

            <div
                className="bucket"
                ref={bucketRef}
                style={{ left: `${bucketX}% ` }}
            >
                🗑️
            </div>

            {compliment && (
                <div className="compliment-popup" key={compliment.id}>
                    {compliment.text}
                </div>
            )}
        </div>
    )
}

export default ComplimentRain
