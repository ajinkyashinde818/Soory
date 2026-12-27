import image from '../assets/envelope.webp'

export default function Envelope({ state = 'sealed' }: {
  state?: 'sealed' | 'opening' | 'closing'
}) {
  return (
    <div className={`envelope ${state}`} aria-hidden="true">
      <div className="envelope-body">
        <img src={image} draggable={false} alt="" width={1586} height={992} />
        {state !== 'sealed' && <>
          <div className="lining" />
          <div className="letter-pocket">
            <div className="insert">Hey Aarya,</div>
          </div>
          <img className="flap" src={image} draggable={false} alt="" />
        </>}
      </div>
    </div>
  )
}
