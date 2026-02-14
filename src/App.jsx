import { useState } from 'react'
import './App.css'
import ComplimentRain from './ComplimentRain'
import SlotMachine from './SlotMachine'
import ScratchCard from './ScratchCard'
import LoveOMeter from './LoveOMeter'
import IntroSequence from './IntroSequence'

function App() {
    const [showIntro, setShowIntro] = useState(true)
    const [activeGame, setActiveGame] = useState(null)

    const goBack = () => setActiveGame(null)

    if (showIntro) {
        return <IntroSequence onComplete={() => setShowIntro(false)} />
    }

    return (
        <div className="app">
            {/* Footer */}
            <footer className="footer">
                Made with ❤️ for Tomma
            </footer>

            {/* Main Content */}
            <main>
                {activeGame === 'rain' && <ComplimentRain onBack={goBack} />}
                {activeGame === 'slots' && <SlotMachine onBack={goBack} />}
                {activeGame === 'scratch' && <ScratchCard onBack={goBack} />}
                {activeGame === 'love' && <LoveOMeter onBack={goBack} />}

                {!activeGame && (
                    <div className="lobby">
                        <h1>Tomma's Love Casino 🎰❤️</h1>
                        <p className="subtitle">Win my heart, every time.</p>

                        <div className="menu">
                            <button className="game-card" onClick={() => setActiveGame('rain')}>
                                <span className="icon">🌧️</span>
                                <span>Compliment Rain</span>
                            </button>

                            <button className="game-card" onClick={() => setActiveGame('slots')}>
                                <span className="icon">🎰</span>
                                <span>Perfect Date Gen</span>
                            </button>

                            <button className="game-card" onClick={() => setActiveGame('scratch')}>
                                <span className="icon">🎫</span>
                                <span>Digital Scratch-Off</span>
                            </button>

                            <button className="game-card" onClick={() => setActiveGame('love')}>
                                <span className="icon">🌡️</span>
                                <span>Love-O-Meter</span>
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}

export default App
