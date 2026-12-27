import { Leaf } from 'lucide-react'
import { diaryPhoto } from '../assets/photos'
import PhotoGallery from '../components/PhotoGallery'

export default function Diary() {
  return (
    <article className="chapter-content gift-story diary">
      <h1>Something About This Little Diary</h1>
      <div className="scrapbook">
        <div className="gift-picture">
          <div className="paper-leaves" aria-hidden="true">
            <Leaf /><i /><Leaf /><i /><Leaf />
          </div>
          <PhotoGallery photos={[diaryPhoto]} label="The green diary" />
        </div>
        <div className="story-text">
          <p>I also saw this beautiful green diary and genuinely liked it.</p>
          <p>I thought it would be a lovely little gift for you.</p>
          <p>I hope you enjoy writing your thoughts, memories and little stories in it. 💚</p>
        </div>
      </div>
    </article>
  )
}
