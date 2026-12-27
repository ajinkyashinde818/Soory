import { braceletPhotos, diaryPhoto } from '../assets/photos'
import PhotoGallery from '../components/PhotoGallery'

export default function Gifts() {
  return (
    <article className="gifts chapter-content text-center">
      <h1>Little Things I Wanted to Give You <span>💚</span></h1>
      <p>The bracelet was something I wanted to give you, and I also found this beautiful green diary that I genuinely liked.</p>
      <div className="keepsakes">
        <PhotoGallery label="The Bracelet" photos={braceletPhotos} chapter="/bracelet" />
        <PhotoGallery label="The Green Diary" photos={[diaryPhoto]} chapter="/diary" />
      </div>
      <p>I hope you like these little gifts. They are simply a small gesture from my side, with no expectations attached.</p>
    </article>
  )
}
