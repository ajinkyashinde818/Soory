import { braceletPhotos } from '../assets/photos'
import PhotoGallery from '../components/PhotoGallery'

export default function Bracelet() {
  return (
    <article className="chapter-content gift-story bracelet">
      <h1>A Little Something I Wanted to Give You <span>💙</span></h1>
      <div className="scrapbook">
        <div className="gift-picture">
          <div className="blue-sparks" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => <i key={i} />)}
          </div>
          <PhotoGallery photos={braceletPhotos} label="Bracelet gallery" />
        </div>
        <div className="story-text">
          <p>Remember the bracelet I bought earlier?</p>
          <p>I actually thought it was a bracelet, but unfortunately, it turned out to be bangles! 😅</p>
          <p>So this time, I bought an actual bracelet for you.</p>
          <p>I hope you like its little blue beads and the thought behind it.</p>
          <p>It's just a small gift from me, with no expectations attached.</p>
        </div>
      </div>
    </article>
  )
}
