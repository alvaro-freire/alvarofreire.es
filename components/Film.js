'use client'

import { useEffect, useRef, useState } from 'react'
import { film } from '@/lib/film'

const clock = (s) => `0:${String(Math.floor(s)).padStart(2, '0')}`
const AV1 = 'video/webm; codecs="av01.0.08M.10, opus"'

// The 16:9 cut wherever the window lies down, the 4:5 one where it stands up:
// phones and tablets held upright. globals.css asks the same thing.
const LYING = '(min-width: 768px) and (min-aspect-ratio: 1/1)'

// Where she is in the first frame of each cut: left, top and width of her
// drawing, as fractions of the picture's width
const CUTS = {
  wide: [0.263, 0.013, 0.691],
  tall: [-0.05, 0.241, 1.069],
}

const VOICES = { en: 'English', es: 'Español' }

const icons = {
  play: 'M7 4.5v15l12.5-7.5z',
  pause: 'M7 5h3.6v14H7zM13.4 5H17v14h-3.6z',
  sound: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15 9a4 4 0 0 1 0 6M17.5 6.5a7.6 7.6 0 0 1 0 11',
  muted: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9.5l5 5M20.5 9.5l-5 5',
  expand: 'M4.5 9V4.5H9M15 4.5h4.5V9M19.5 15v4.5H15M9 19.5H4.5V15',
}
const Icon = ({ name, solid }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill={solid ? 'currentColor' : 'none'} stroke={solid ? 'none' : 'currentColor'} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d={icons[name]} />
  </svg>
)

/**
 * Film — the home page's first screen and its player. `children` is the
 * still: the cow, the headline and a link marked `data-film-play` that
 * points to the MP4, so without JS it opens the file. With JS the film
 * plays in the same frame, and when it ends the still comes back.
 *
 * Nothing is downloaded until someone presses play. The timeline is the
 * day the film goes through: chapters are its hours, and the yellow line
 * is the playhead. Progress is written to its transform each frame, not to
 * state, so playing re-renders nothing but the caption. Everything can be
 * interrupted halfway: closed while it opens, reopened while it closes.
 * `closing` is the picture fading into the still, with her where the film
 * begins; `idle`, her walk back.
 *
 * There are four films, two shapes in two languages. Turning the screen or
 * changing the voice goes on with the other one from the same second.
 */
export default function Film({ children }) {
  const root = useRef(null)
  const video = useRef(null)
  const range = useRef(null)
  const time = useRef(null)
  const key = useRef(null)
  const played = useRef(null)
  const sleep = useRef(null)
  const end = useRef(null)
  const frame = useRef(0)
  const [state, setState] = useState('idle') // idle · loading · playing · paused · closing
  const [muted, setMuted] = useState(false)
  const [lang, setLang] = useState('en')
  const [captions, setCaptions] = useState(true)
  const [cue, setCue] = useState('')
  const [chapter, setChapter] = useState(-1)
  const open = state !== 'idle' && state !== 'closing'

  // The playhead
  useEffect(() => {
    if (!open) return undefined
    const tick = () => {
      const t = video.current.currentTime
      played.current.style.transform = `scaleX(${t / film.seconds})`
      if (document.activeElement !== range.current || state === 'playing') range.current.value = t
      if (time.current.textContent !== clock(t)) {
        time.current.textContent = clock(t)
        range.current.setAttribute('aria-valuetext', clock(t))
      }
      setChapter(film.chapters.findLastIndex((c) => t >= c.at)) // same value, no render
      frame.current = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame.current)
  }, [open, state])

  /** Puts on the film for this window and this voice, if it isn't on already. */
  const load = (voice = lang) => {
    const v = video.current
    const cut = window.matchMedia(LYING).matches ? 'wide' : 'tall'
    const name = `/film/${cut}${voice === 'en' ? '' : `-${voice}`}`

    // Where she has to walk to: from her place in the layout, not from where a close still has her
    const cow = root.current.querySelector('.hero-cow')
    const ground = cow.offsetParent.getBoundingClientRect()
    const picture = v.getBoundingClientRect()
    const [x, y, w] = CUTS[cut].map((n) => n * picture.width)
    root.current.style.setProperty('--cow-x', `${picture.x + x - ground.x - cow.offsetLeft + cow.offsetWidth / 2}px`)
    root.current.style.setProperty('--cow-y', `${picture.y + y - ground.y - cow.offsetTop}px`)
    root.current.style.setProperty('--cow-s', w / cow.offsetWidth)

    if (v.dataset.name === name) return
    const at = v.currentTime
    const going = !v.paused
    if (open && v.readyState > 1) {
      // The frame it stopped at stays behind until the other film has its own
      const still = Object.assign(document.createElement('canvas'), { width: v.videoWidth, height: v.videoHeight })
      still.getContext('2d').drawImage(v, 0, 0)
      v.style.background = `url(${still.toDataURL('image/jpeg', 0.9)}) center / cover`
      v.onseeked = () => { v.style.background = '' }
    }
    v.dataset.name = name
    v.src = `${name}.${v.canPlayType(AV1) === 'probably' ? 'webm' : 'mp4'}`
    v.onerror = () => {
      if (!v.src.endsWith('.webm')) return setState('idle')
      v.src = `${name}.mp4`
      v.play().catch(() => {})
    }
    if (open) {
      v.preload = 'auto' // paused, nothing else would fetch it
      v.currentTime = at // where it will start, once it knows how long it is
    }
    if (going) v.play().catch(() => {})
  }

  const play = (from) => {
    const v = video.current
    clearTimeout(end.current)
    load()
    if (from !== undefined || !open) v.currentTime = from ?? 0
    if (!open) setState('loading')
    v.play().catch(() => {})
  }

  const speak = (voice) => {
    setLang(voice)
    setCue('')
    if (open) load(voice)
  }

  useEffect(() => {
    if (!open) return undefined
    const lying = window.matchMedia(LYING)
    const turn = () => load()
    lying.addEventListener('change', turn)
    return () => lying.removeEventListener('change', turn)
  })

  const close = () => {
    clearTimeout(end.current)
    cancelAnimationFrame(frame.current) // or it writes the time once more
    video.current.pause()
    played.current.style.transform = ''
    range.current.value = 0
    time.current.textContent = clock(0)
    if (document.fullscreenElement) document.exitFullscreen()
    setState('closing')
    setCue('')
    setChapter(-1)
    // The last frame fades into the still first; only then does she walk back
    end.current = setTimeout(() => {
      video.current.currentTime = 0
      setState('idle')
    }, 340)
  }

  // The video knows before the page does: five quick presses end where they should
  const toggle = () => (video.current.paused ? play() : video.current.pause())

  const seek = (t) => {
    if (open) video.current.currentTime = t
    else play(t)
  }

  // Element fullscreen keeps these controls; iPhone only knows its own player
  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else if (root.current.requestFullscreen) root.current.requestFullscreen()
    else video.current.webkitEnterFullscreen?.()
  }

  // In full screen the controls leave when the pointer rests, the captions stay
  const wake = () => {
    if (!document.fullscreenElement) return
    root.current.dataset.awake = ''
    clearTimeout(sleep.current)
    sleep.current = setTimeout(() => delete root.current?.dataset.awake, 2200)
  }

  const onStill = (e) => {
    if (!e.target.closest('[data-film-play]')) return
    e.preventDefault()
    play(0)
    key.current.focus({ preventScroll: true }) // the still goes inert under it
  }

  const onTrack = (el) => {
    if (!el) return
    el.track.mode = 'hidden' // the line under the picture shows them, not the picture
    el.track.oncuechange = () => setCue([...(el.track.activeCues ?? [])].at(-1)?.text ?? '') // the newest, where two meet
  }

  return (
    <>
      <section
        ref={root}
        className="film"
        data-state={state}
        aria-label={`Film: ${film.title}`}
        onPointerMove={wake}
        onKeyDown={(e) => {
          wake()
          if (open && e.key === 'Escape' && !document.fullscreenElement) close()
        }}
      >
        <div className="film-frame">
          <div className="film-still" inert={open} onClick={onStill}>{children}</div>
          <video
            ref={video}
            className="film-video"
            playsInline
            preload="none"
            tabIndex={-1}
            onClick={toggle}
            onPlaying={() => setState('playing')}
            onPause={() => open && !video.current.ended && setState('paused')}
            onEnded={() => { end.current = setTimeout(close, 900) }}
          >
            {open && <track key={lang} ref={onTrack} kind="captions" src={`/film/captions.${lang}.vtt`} srcLang={lang} label={VOICES[lang]} default />}
          </video>
        </div>

        {/* A click leaves the focus on play, so that space pauses and doesn't press the same chapter again */}
        <div className="film-bar" onClick={(e) => e.detail && key.current.focus({ preventScroll: true })}>
          <div className="film-axis">
            <div className="film-ticks" aria-hidden="true" />
            <div ref={played} className="film-played" aria-hidden="true" />
            <input
              ref={range}
              type="range"
              min="0"
              max={film.seconds}
              step="any"
              defaultValue="0"
              aria-label="Position in the film, in seconds"
              onChange={(e) => seek(Number(e.target.value))}
            />
            <ol className="film-chapters">
              {film.chapters.map((c, i) => (
                <li key={c.at} style={{ left: `${(c.at / film.seconds) * 100}%` }}>
                  <button type="button" aria-current={i === chapter ? 'step' : undefined} onClick={() => play(c.at)}>
                    <span lang={lang} className="max-lg:hidden">{c[lang][0]}</span>
                    <span lang={lang} className="lg:hidden">{c[lang][1]}</span>
                    <span lang={lang} className="sr-only">, {film.words[lang].from} {clock(c.at)}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="film-row">
            <button ref={key} type="button" className="film-key" onClick={toggle} aria-label={state === 'playing' ? 'Pause' : 'Play the film'}>
              <Icon name={state === 'playing' ? 'pause' : 'play'} solid />
            </button>
            <p className="film-time"><span ref={time}>0:00</span> / {clock(film.seconds)}</p>
            <p className="film-line" aria-hidden={open}>
              <span lang={lang}>{open ? captions && cue : film.words[lang].voices}</span>
            </p>
            <div className="film-keys">
              <div role="group" aria-label="Voice" className="flex">
                {Object.entries(VOICES).map(([code, name]) => (
                  <button key={code} type="button" lang={code} className="film-key film-voice" aria-pressed={code === lang} aria-label={name} onClick={() => speak(code)}>
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
              {open && <>
                <button type="button" className="film-key" aria-pressed={captions} aria-label="Captions" onClick={() => setCaptions(!captions)}>
                  <span className="film-cc" aria-hidden="true">CC</span>
                </button>
                <button
                  type="button"
                  className="film-key"
                  aria-pressed={muted}
                  aria-label="Mute"
                  onClick={() => {
                    video.current.muted = !muted
                    setMuted(!muted)
                  }}
                >
                  <Icon name={muted ? 'muted' : 'sound'} />
                </button>
                <button type="button" className="film-key" aria-label="Full screen" onClick={fullscreen}>
                  <Icon name="expand" />
                </button>
              </>}
            </div>
          </div>
        </div>
      </section>

      {/* Here and not on the page: it follows the voice, and it is sent once instead of twice */}
      <div className="container-wide pb-14 md:pb-20">
        <details className="transcript border-t border-border pt-3">
          <summary lang={lang} className="mono-label cursor-pointer w-fit hover:text-primary py-1">{film.words[lang].read}</summary>
          <ol className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-3">
            {film.transcript.map((moment) => (
              <li key={moment.said.en} lang={lang}>
                <p className="text-body-sm">{moment.seen[lang]}</p>
                <p className="text-body text-primary mt-1">“{moment.said[lang]}”</p>
              </li>
            ))}
          </ol>
        </details>
      </div>
    </>
  )
}
