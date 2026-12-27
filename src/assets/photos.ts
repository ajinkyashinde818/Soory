import bracelet1 from './images/bracelet-1.jpg'
import bracelet2 from './images/bracelet-2.jpg'
import diary from './images/diary.jpg'

export interface GiftPhoto {
  src: string
  alt: string
  width: number
  height: number
}

export const braceletPhotos: GiftPhoto[] = [
  {
    src: bracelet1, width: 573, height: 573,
    alt: 'Blue bead bracelet with a silver heart charm in a pale green box on cream satin',
  },
  {
    src: bracelet2, width: 573, height: 571,
    alt: 'A closer view of the blue beads, silver chain and heart charm nestled in the box',
  },
]

export const diaryPhoto: GiftPhoto = {
  src: diary, width: 565, height: 574,
  alt: 'The green Vintage Charm Paperkraft diary with silver quills and writing tools on its cover',
}
