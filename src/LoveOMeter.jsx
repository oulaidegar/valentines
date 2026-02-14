import { useState, useRef, useEffect } from 'react'
import confetti from 'canvas-confetti'
import './Games.css'

function LoveOMeter({ onBack }) {
    const [loveLevel, setLoveLevel] = useState(0) // 0 to 100
    const [hearts, setHearts] = useState([])
    const requestRef = useRef()

    // Background color interpolation: Pink (#ffcccc) to Deep Red (#8b0000)
    const getBackgroundColor = (level) => {
        // Basic interpolation
        const r1 = 255, g1 = 204, b1 = 204 // #ffcccc
        const r2 = 139, g2 = 0, b2 = 0     // #8b0000

        const r = Math.round(r1 + (r2 - r1) * (level / 100))
        const g = Math.round(g1 + (g2 - g1) * (level / 100))
        const b = Math.round(b1 + (b2 - b1) * (level / 100))

        return `rgb(${r}, ${g}, ${b})`
    }

    // Handle slider change
    const handleChange = (e) => {
        const val = parseInt(e.target.value)
        setLoveLevel(val)

        if (val === 100) {
            celebrate()
        }
    }

    const celebrate = () => {
        const duration = 3000
        const end = Date.now() + duration

        const frame = () => {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff0000', '#ffffff']
            })
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff0000', '#ffffff']
            })

            if (Date.now() < end) {
                requestAnimationFrame(frame)
            }
        }
        frame()
    }

    // Preload images for smooth transition
    useEffect(() => {
        const images = [
            "/bitmoji-start.png",
            "/bitmoji-medium.png",
            "/bitmoji-high.png",
            "/bitmoji-max.png"
        ]
        images.forEach(src => {
            const img = new Image()
            img.src = src
        })
    }, [])

    // Generate hearts based on level
    useEffect(() => {
        // Only spawn hearts if moving
        if (loveLevel === 0) return

        const intervalTime = Math.max(100, 1000 - (loveLevel * 9))

        const interval = setInterval(() => {
            const id = Date.now() + Math.random()
            setHearts(prev => [...prev, {
                id,
                left: Math.random() * 100,
                animationDuration: Math.random() * 2 + 1 + 's'
            }])

            setTimeout(() => {
                setHearts(prev => prev.filter(h => h.id !== id))
            }, 3000)
        }, intervalTime)

        return () => clearInterval(interval)
    }, [loveLevel])

    // Determine active index (0 to 3) based on level
    const getActiveIndex = () => {
        if (loveLevel >= 100) return 3
        if (loveLevel >= 70) return 2
        if (loveLevel >= 30) return 1
        return 0
    }

    const images = [
        "/bitmoji-start.png",
        "/bitmoji-medium.png",
        "/bitmoji-high.png",
        "/bitmoji-max.png"
    ]

    return (
        <div
            className="game-container love-o-meter"
            style={{ backgroundColor: getBackgroundColor(loveLevel) }}
        >
            <button className="back-btn" onClick={onBack}>← Back</button>
            <h2>Love-O-Meter ❤️</h2>

            {hearts.map(h => (
                <div
                    key={h.id}
                    className="floating-heart"
                    style={{
                        left: `${h.left}%`,
                        animationDuration: h.animationDuration
                    }}
                >
                    ❤️
                </div>
            ))}

            <div className="meter-content">
                <div className="bitmoji-container">
                    <div
                        className="carousel-track"
                        style={{ transform: `translateX(-${getActiveIndex() * 100}%)` }}
                    >
                        {images.map((src, index) => (
                            <div key={index} className="carousel-slide">
                                <img
                                    src={src}
                                    alt={`Level ${index}`}
                                    className="bitmoji"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = "https://sdk.bitmoji.com/render/panel/10212078-99380630656_7-s5-v1.png?transparent=1&palette=1"
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="status-text">
                    {loveLevel < 100 ? (
                        <h3>Love Level: {loveLevel < 20 ? "A little..." : loveLevel < 60 ? "Getting there..." : "SO MUCH!"}</h3>
                    ) : (
                        <h3 className="error-text">⚠️ ERROR: LOVE EXCEEDING CAPACITY! ⚠️</h3>
                    )}
                </div>

                <input
                    type="range"
                    min="0"
                    max="100"
                    value={loveLevel}
                    onChange={handleChange}
                    className="love-slider"
                />
                <p>Slide to measure my love for you</p>
            </div>
        </div>
    )
}

export default LoveOMeter
