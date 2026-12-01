import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Briefcase, Pause, Play, Users, ArrowUpRight } from 'lucide-react'
import Chatbot from '../Chatbot'
import './ExecutivePreview.css'

const songs = [
  { title: 'One More Night', genre: 'Ballad', src: '/audio/One More Night V3 - MST.m4a' },
  { title: "No More Waitin'", genre: 'Reggae', src: '/audio/No More Waiting - V6 MST.m4a' },
  { title: 'Can You Feel It', genre: 'Funk', src: '/audio/Aldente LIVE V1 (PreMST 1).m4a' },
  { title: "I'd Never Be Like", genre: 'Alternative Rock', src: '/audio/NBL - 2026 V1 MST1 2.m4a' },
  { title: 'Reflection', genre: 'Hip-Hop', src: '/audio/REFLECTION 2026 PREMST.m4a' },
]

function Title() {
  return (
    <h1 className="ep-title">
      <img src="/images/title.png" alt="A Colorful Tale" />
    </h1>
  )
}

function MusicList() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [current, setCurrent] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  const toggle = (index: number) => {
    const audio = audioRef.current
    if (!audio) return
    if (current === index) {
      if (audio.paused) audio.play()
      else audio.pause()
      return
    }
    audio.src = songs[index].src
    setCurrent(index)
    setProgress(0)
    audio.play()
  }

  const seek = (index: number, e: React.MouseEvent<HTMLSpanElement>) => {
    const audio = audioRef.current
    if (!audio || current !== index || !audio.duration) return
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration
  }

  useEffect(() => {
    const audio = audioRef.current
    return () => audio?.pause()
  }, [])

  return (
    <div className="ep-music">
      <h2 className="ep-heading">The Original Music</h2>
      <p className="ep-subtle">11 original songs · 5 developed demos</p>
      <ul className="ep-song-list">
        {songs.map((song, index) => {
          const isCurrent = current === index
          const isPlaying = isCurrent && playing
          return (
            <li key={song.title}>
              <button
                type="button"
                className={`ep-song ${isCurrent ? 'active' : ''}`}
                onClick={() => toggle(index)}
                aria-label={`${isPlaying ? 'Pause' : 'Play'} ${song.title}`}
              >
                <span className="ep-song-icon">
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </span>
                <span className="ep-song-body">
                  <span className="ep-song-title">{song.title}</span>
                  <span className="ep-song-genre">{song.genre}</span>
                  <span className="ep-song-track" onClick={(e) => seek(index, e)}>
                    <span
                      className="ep-song-fill"
                      style={{ width: `${isCurrent ? progress * 100 : 0}%` }}
                    />
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false)
          setProgress(0)
        }}
        onTimeUpdate={(e) => {
          const a = e.currentTarget
          if (a.duration) setProgress(a.currentTime / a.duration)
        }}
      />
    </div>
  )
}

const visionCards = [
  { icon: BookOpen, title: 'Pitch Deck', sub: 'View presentation', href: '/pitch-deck.pdf', external: true },
  { icon: Users, title: 'Characters', sub: 'Meet the ensemble', href: '/#characters', external: false },
  { icon: Briefcase, title: 'Business Vision', sub: 'Explore the opportunity', href: '/pitch-deck.pdf', external: true },
]

export default function ExecutivePreview() {
  useEffect(() => {
    document.title = 'Executive Preview · A Colorful Tale'
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="ep-page">
      <div className="ep-container">
        <header className="ep-hero">
          <p className="ep-eyebrow">Executive Preview</p>
          <Title />
          <p className="ep-logline">
            When a grieving boy shuts the world out, the forgotten keepsakes he created come to
            life through music and chaos, determined to help him find his voice again.
          </p>
          <p className="ep-format">An Original Animated Musical Feature</p>
        </header>

        <hr className="ep-rule" />

        <section className="ep-media">
          <div className="ep-trailer">
            <div className="ep-trailer-head">
              <h2 className="ep-heading">The Official Trailer</h2>
              <span className="ep-subtle">3:36</span>
            </div>
            <div className="ep-video">
              <video controls playsInline preload="metadata" poster="/videos/trailer-poster.jpg">
                <source src="/videos/trailer.webm" type='video/webm; codecs="av01.0.05M.10, opus"' />
                <source src="/videos/trailer.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
          <MusicList />
        </section>

        <hr className="ep-rule" />

        <section className="ep-vision">
          <h2 className="ep-heading center">Explore the Vision</h2>
          <div className="ep-cards">
            {visionCards.map(({ icon: Icon, title, sub, href, external }) => (
              <a
                key={title}
                href={href}
                className="ep-card"
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <Icon size={32} strokeWidth={1.5} />
                <span className="ep-card-title">{title}</span>
                <span className="ep-card-sub">{sub}</span>
                <ArrowUpRight size={14} className="ep-card-arrow" />
              </a>
            ))}
          </div>
        </section>

        <hr className="ep-rule" />

        <footer className="ep-footer">
          <p className="ep-credit">Written and created by Ohitiin</p>
          <p className="ep-subtle">Screenplay available upon request.</p>
          <div className="ep-actions">
            <Link to="/" className="ep-btn">Full Website</Link>
            <button
              type="button"
              className="ep-btn"
              onClick={() => window.dispatchEvent(new Event('chatbot:open'))}
            >
              Ask Our AI
            </button>
            <a href="mailto:Ohitiin@gmail.com" className="ep-btn">Contact</a>
          </div>
        </footer>
      </div>
      <Chatbot />
    </div>
  )
}
