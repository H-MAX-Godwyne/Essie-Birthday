
import { useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch (error) {
        console.error('Music could not play:', error)
        setIsPlaying(false)
      }
    } else {
      audio.pause()
      setIsPlaying(false)
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/romantic-instrumental.mp3"
        loop
        preload="none"
        volume={0.35}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <button
        type="button"
        className={`music-player ${isPlaying ? 'music-playing' : ''}`}
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? (
          <Volume2 size={21} />
        ) : (
          <VolumeX size={21} />
        )}

        <span>{isPlaying ? 'MUSIC ON' : 'PLAY MUSIC'}</span>

        {isPlaying && (
          <span className="music-equalizer">
            <i />
            <i />
            <i />
          </span>
        )}
      </button>
    </>
  )
}
