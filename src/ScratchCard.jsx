import { useRef, useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import './Games.css'

function ScratchCard({ onBack }) {
    const canvasRef = useRef(null)
    const containerRef = useRef(null)
    const [isRevealed, setIsRevealed] = useState(false)
    const isDrawing = useRef(false)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        const container = containerRef.current

        // Set canvas size to match container
        canvas.width = container.offsetWidth
        canvas.height = container.offsetHeight

        // Fill with Rose Gold Gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
        gradient.addColorStop(0, '#e6c2bf') // Rose gold light
        gradient.addColorStop(0.5, '#b76e79') // Rose gold dark
        gradient.addColorStop(1, '#e6c2bf')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        // Add text "Scratch for a surprise"
        ctx.font = '30px "Playfair Display", serif'
        ctx.fillStyle = '#fff'
        ctx.textAlign = 'center'
        ctx.shadowColor = 'rgba(0,0,0,0.3)'
        ctx.shadowBlur = 4
        ctx.fillText("Scratch to Reveal ✨", canvas.width / 2, canvas.height / 2)

        // Handle Resize (Basic)
        const handleResize = () => { } // skipped for now
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const getPosition = (e) => {
        const canvas = canvasRef.current
        const rect = canvas.getBoundingClientRect()
        const clientX = e.touches ? e.touches[0].clientX : e.clientX
        const clientY = e.touches ? e.touches[0].clientY : e.clientY
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        }
    }

    const scratch = (e) => {
        if (!isDrawing.current || isRevealed) return

        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        const pos = getPosition(e)

        ctx.globalCompositeOperation = 'destination-out'
        ctx.beginPath()
        ctx.arc(pos.x, pos.y, 40, 0, Math.PI * 2) // Larger brush
        ctx.fill()

        checkReveal()
    }

    const checkReveal = () => {
        // ... (check logic same)
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        // Optimization: throttle checking? For now keep simple

        // Only check every few frames? Or just checking less pixels?
        // Let's stick to existing logic but maybe check less often if performance is bad.
        // For now, existing logic is fine.

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const pixels = imageData.data
        let transparent = 0

        // Check every 10th pixel for performance
        for (let i = 3; i < pixels.length; i += 40) {
            if (pixels[i] === 0) transparent++
        }

        const totalPixelsChecked = pixels.length / 40
        const percentage = (transparent / totalPixelsChecked) * 100

        if (percentage > 45) { // Reveal slightly earlier
            setIsRevealed(true)
            canvas.style.transition = 'opacity 1s ease-out'
            canvas.style.opacity = '0'
            confetti({
                particleCount: 200,
                spread: 120,
                origin: { y: 0.6 },
                colors: ['#d4af37', '#ff4d4d', '#ffffff'] // Gold, Red, White
            })
            setTimeout(() => {
                canvas.style.display = 'none'
            }, 1000)
        }
    }

    return (
        <div className="game-container scratch-game">
            <button className="back-btn" onClick={onBack}>← Back</button>
            <h2>Digital Scratch-Off 🎫</h2>
            <p>A little surprise hidden just for you...</p>

            <div className="scratch-card-container" ref={containerRef}>
                <div className="hidden-content">
                    <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🎁</div>
                    <img
                        src="https://placehold.co/600x300/fff0f0/d60000?text=I+Love+You+Tomma!"
                        alt="Us"
                        className="secret-image"
                        style={{
                            border: 'none',
                            boxShadow: 'none',
                            maxWidth: '90%',
                            maxHeight: '160px',
                            objectFit: 'contain',
                            borderRadius: '10px'
                        }}
                    />
                    <p className="secret-text" style={{ fontSize: '1.2rem', marginTop: '1rem' }}>
                        "In all the world, there is no heart for me like yours.<br />
                        In all the world, there is no love for you like mine."
                    </p>
                </div>
                <canvas
                    ref={canvasRef}
                    className="scratch-canvas"
                    onMouseDown={() => isDrawing.current = true}
                    onMouseUp={() => isDrawing.current = false}
                    onMouseMove={scratch}
                    onTouchStart={() => isDrawing.current = true}
                    onTouchEnd={() => isDrawing.current = false}
                    onTouchMove={scratch}
                />
            </div>
        </div>
    )
}

export default ScratchCard
