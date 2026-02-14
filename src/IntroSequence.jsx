import { useState, useEffect } from 'react'
import './App.css'

const TOTAL_PHOTOS = 19
const PHOTO_DELAY = 4000 // 4 seconds

function IntroSequence({ onComplete }) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [photos, setPhotos] = useState([])
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        // Generate photo list
        try {
            const list = Array.from({ length: TOTAL_PHOTOS }, (_, i) => ({
                id: i,
                src: `/photo${i + 1}.jpg`,
                rotation: Math.random() * 10 - 5,
                x: Math.random() * 20 - 10,
                y: Math.random() * 20 - 10
            }))
            // Preload images
            list.forEach(item => {
                const img = new Image()
                img.src = item.src
            })

            setPhotos(list)
            setLoaded(true)
        } catch (e) {
            console.error("Error generating photos:", e)
        }

        const interval = setInterval(() => {
            setCurrentIndex(prev => {
                if (prev < TOTAL_PHOTOS) return prev + 1
                clearInterval(interval)
                return prev
            })
        }, PHOTO_DELAY)

        return () => clearInterval(interval)
    }, [])

    if (!loaded) return <div style={{ padding: 20 }}>Loading memories...</div>

    return (
        <div className="intro-container">
            <div className="photo-stack">
                {photos.map((photo, index) => (
                    index <= currentIndex && (
                        <div
                            key={photo.id}
                            className={`stacked-photo ${index === currentIndex ? 'animate-drop' : ''}`}
                            style={{
                                transform: `translate(-50%, -50%) rotate(${photo.rotation}deg) translate(${photo.x}px, ${photo.y}px)`,
                                zIndex: index,
                                opacity: 1 // Force visibility
                            }}
                        >
                            <img
                                src={photo.src}
                                alt={`Memory ${index + 1}`}
                                onError={(e) => {
                                    console.warn(`Failed to load ${photo.src}`)
                                    e.target.onerror = null;
                                    e.target.src = `https://placehold.co/400x500/fff0f0/d60000?text=Photo+${index + 1}`
                                }}
                            />
                        </div>
                    )
                ))}
            </div>

            <div className="intro-controls" style={{ zIndex: 9999, position: 'relative' }}>
                <button
                    className="skip-btn"
                    onClick={onComplete}
                    style={{ color: '#555', fontSize: '1.2rem', cursor: 'pointer', padding: '10px' }}
                >
                    {currentIndex < TOTAL_PHOTOS ?
                        `Skip to Casino (${currentIndex + 1}/${TOTAL_PHOTOS}) ⏩` :
                        "✨ Enter Tomma's Love Casino ✨"
                    }
                </button>
            </div>
        </div>
    )
}

export default IntroSequence
