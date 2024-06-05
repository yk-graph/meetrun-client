'use client'

import Image from 'next/image'

interface FirstViewProps {
  imageUrl: string
  children?: React.ReactNode
}

const FirstView = ({ imageUrl, children }: FirstViewProps) => {
  return (
    <div className="absolute top-0 left-0 flex justify-center items-center h-[480px] md:h-[400px] w-full">
      <Image src={`${imageUrl}`} alt="cover-image" fill sizes="100%" className="object-cover" priority />

      {children}

      {/* svg画像の上部分のhight...section全体の高さ - svg画像の下部分の高さ の値 */}
      <div className="absolute top-0 h-[400px] md:h-[320px] w-full bg-black/25" />
      {/* svg画像の下部分のhight...svg画像を作成した時に指定した高さと同じにする */}
      <div className="absolute bottom-0 h-[80px] w-full bg-[url('/svg/round.svg')] bg-black/25" />
    </div>
  )
}

export default FirstView
