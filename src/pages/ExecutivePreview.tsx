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
      <img src="/images/title-oneline.jpg" alt="A Colorful Tale" />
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
      <div className="ep-section-head">
        <h2 className="ep-heading">The Original Music</h2>
      </div>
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
                  {isPlaying ? <Pause size={12} /> : <Play size={12} />}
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
  { icon: BookOpen, title: 'Pitch Deck', href: '/pitch-deck.pdf', newTab: true },
  { icon: Users, title: 'Characters', href: '/#characters', newTab: false },
  { icon: Briefcase, title: 'Business Vision', href: '/business-vision', newTab: false },
]

export default function ExecutivePreview() {
  useEffect(() => {
    document.title = 'Executive Preview · A Colorful Tale'
    window.scrollTo(0, 0)

    // Only one thing plays at a time: starting the trailer pauses a song, and vice versa.
    const onPlay = (e: Event) => {
      document.querySelectorAll<HTMLMediaElement>('.ep-page video, .ep-page audio').forEach((m) => {
        if (m !== e.target) m.pause()
      })
    }
    document.addEventListener('play', onPlay, true)
    return () => document.removeEventListener('play', onPlay, true)
  }, [])

  return (
    <div className="ep-page">
      <header className="ep-hero">
        <Title />
        <p className="ep-logline">
          When a grieving boy shuts the world out, the forgotten keepsakes he created come to
          life through music and chaos, determined to help him find his voice again.
        </p>
        <p className="ep-format">An Original Animated Musical Feature</p>
      </header>

      <main className="ep-media">
        <section className="ep-trailer" aria-label="Trailer">
          <div className="ep-section-head">
            <h2 className="ep-heading">Trailer</h2>
            <span className="ep-subtle">3:36</span>
          </div>
          <div className="ep-video-box">
            <video controls playsInline preload="metadata" poster="/videos/trailer-poster.jpg">
              <source src="/videos/trailer.webm" type='video/webm; codecs="av01.0.05M.10, opus"' />
              <source src="/videos/trailer.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Six links in a 3×2 grid, centred under the trailer, with the credits either side */}
          <div className="ep-links">
            <p className="ep-side ep-side-left">Written and created by Ohitiin</p>
            <nav className="ep-link-grid" aria-label="More about the project">
              {visionCards.map(({ icon: Icon, title, href, newTab }) => (
                <a
                  key={title}
                  href={href}
                  className="ep-card"
                  {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <Icon size={14} strokeWidth={1.6} />
                  <span>{title}</span>
                  <ArrowUpRight size={11} className="ep-card-arrow" />
                </a>
              ))}
              <Link to="/" className="ep-btn">Full Website</Link>
              <button
                type="button"
                className="ep-btn"
                onClick={() => window.dispatchEvent(new Event('chatbot:open'))}
              >
                Ask Our AI
              </button>
              <a href="mailto:Ohitiin@gmail.com" className="ep-btn">Contact</a>
            </nav>
            <p className="ep-side ep-side-right">Screenplay available upon request.</p>
          </div>
        </section>
        <MusicList />
      </main>

      <p className="ep-copyright">
        Copyright ©2026 by Ohitiin.
        <br />
        All Rights Reserved
      </p>

      <Chatbot hideLauncher />
    </div>
  )
}
