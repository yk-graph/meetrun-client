import Image from 'next/image'

interface Props {
  imageUrl: string
  children: React.ReactNode
}

export const ParallaxContainer = ({ imageUrl, children }: Props) => {
  return (
    <>
      {/* 背景の画像を固定 */}
      <div className="fixed h-full w-full overflow-hidden z-10">
        <Image src={imageUrl} alt="ページ画像" fill sizes="100%" priority className="object-cover" />
      </div>
      {children}
    </>
  )
}
