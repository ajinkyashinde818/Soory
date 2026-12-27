import { useRef, useState, type TouchEvent } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import type { GiftPhoto } from '../assets/photos'

interface GalleryProps {
  photos: GiftPhoto[]
  label: string
  chapter?: '/bracelet' | '/diary'
}

export default function PhotoGallery({ photos, label, chapter }: GalleryProps) {
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const photo = photos[index]
  const multiple = photos.length > 1

  function change(by: number) {
    setIndex(current => (current + by + photos.length) % photos.length)
  }

  function start(event: TouchEvent) {
    const finger = event.touches[0]
    touchStart.current = event.touches.length === 1 ?
      { x: finger.clientX, y: finger.clientY } : null
  }

  function swipe(event: TouchEvent) {
    if (!touchStart.current || !multiple) return
    const finger = event.changedTouches[0]
    const dx = finger.clientX - touchStart.current.x
    const dy = finger.clientY - touchStart.current.y
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) change(dx > 0 ? -1 : 1)
    touchStart.current = null
  }

  function controls() {
    return multiple && (
      <div className="gallery-controls flex items-center justify-center">
        <button aria-label="Previous photo" onClick={() => change(-1)}><ChevronLeft size={19} /></button>
        <span aria-live="polite" aria-atomic="true" className={chapter ? 'sr-only' : undefined}>
          {index + 1} / {photos.length}
        </span>
        <button aria-label="Next photo" onClick={() => change(1)}><ChevronRight size={19} /></button>
      </div>
    )
  }

  // Layer the two views in one grid cell so switching photos never shifts the caption.
  const picture = (
    <span className="photo-stack" onTouchStart={start} onTouchEnd={swipe}>
      {photos.map(({ src, alt, width, height }, i) => (
        <img key={src} src={src} alt={alt} width={width} height={height}
          aria-hidden={i !== index} draggable={false} />
      ))}
    </span>
  )

  return (
    <div className="gallery" role="group" aria-label={label} data-chapter={chapter}
      onKeyDown={event => {
        if (!multiple || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
        event.preventDefault()
        change(event.key === 'ArrowLeft' ? -1 : 1)
      }}>
      {chapter ? (
        <Link className="print" to={chapter} aria-label={label}>
          {picture}
          <span className="gift-caption">{label} <ArrowUpRight size={18} aria-hidden="true" /></span>
        </Link>
      ) : (
        <div className="photo-frame">
          <button className="photo-expand" onClick={() => dialog.current?.showModal()}
            aria-label={`Enlarge photo. ${photo.alt}`}>
            {picture}
            <span className="expand-icon"><Expand size={17} /></span>
          </button>
        </div>
      )}
      {controls()}
      {!chapter && createPortal(
        <dialog className="lightbox" ref={dialog} aria-label={label} onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}>
          <button className="icon-button close" aria-label="Close photo" onClick={() => dialog.current?.close()}>
            <X size={22} />
          </button>
          {picture}
          {controls()}
        </dialog>,
        document.getElementById('journal')!,
      )}
    </div>
  )
}
