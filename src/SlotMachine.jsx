import { useState } from 'react'
import confetti from 'canvas-confetti'
import './Games.css'

const REEL1 = ["Eating Banh Mi 🥖", "Eating Cruffins 🥐", "Cooking Together 🍳", "Coffee Dates ☕", "Trying New Food 🍜", "Brunch 🥞"]
const REEL2 = ["Traveling ✈️", "Swimming 🏊‍♀️", "Going to Movies 🎬", "Road Trips 🚗", "Shopping 🛍️", "Adventures 🗺️"]
const REEL3 = ["Cuddling 🫂", "Yoda & Casper 🐱", "Reading Together 📖", "Back Scratches 💆‍♀️", "Podcasts 🎧", "Napping 💤"]

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)]

function SlotMachine({ onBack }) {
    const [results, setResults] = useState([REEL1[0], REEL2[0], REEL3[0]])
    const [spinning, setSpinning] = useState(false)

    const handleSpin = () => {
        if (spinning) return
        setSpinning(true)

        let interval
        let counter = 0

        interval = setInterval(() => {
            setResults([getRandom(REEL1), getRandom(REEL2), getRandom(REEL3)])
            counter++
            if (counter > 20) {
                clearInterval(interval)
                const finalResults = [getRandom(REEL1), getRandom(REEL2), getRandom(REEL3)]
                setResults(finalResults)
                setSpinning(false)
                celebrate()
            }
        }, 100)
    }

    const celebrate = () => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#gold', '#fff']
        })
    }

    return (
        <div className="game-container slot-machine">
            <button className="back-btn" onClick={onBack}>← Back</button>
            <h2>Perfect Date Generator 🎰</h2>

            <div className="reels">
                <div className={`reel ${spinning ? 'spinning' : ''}`}>{results[0]}</div>
                <div className={`reel ${spinning ? 'spinning' : ''}`}>{results[1]}</div>
                <div className={`reel ${spinning ? 'spinning' : ''}`}>{results[2]}</div>
            </div>

            <button className="spin-btn" onClick={handleSpin} disabled={spinning}>
                {spinning ? 'Planning...' : 'PLAN DATE!'}
            </button>

            {!spinning && results && (
                <div className="result-promise">
                    <p>Let's do this: <strong>{results[0]}</strong>, then <strong>{results[1]}</strong>, and end with <strong>{results[2]}</strong>! ❤️</p>
                </div>
            )}
        </div>
    )
}

export default SlotMachine
