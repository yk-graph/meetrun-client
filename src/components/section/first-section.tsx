import Image from 'next/image'

interface FirstSectionProps {
  title: string
  imageUrl: string
}

const FirstSection = ({ title, imageUrl }: FirstSectionProps) => {
  return (
    <div className="relative flex justify-center items-center h-[480px] md:h-[400px]">
      <Image src={`${imageUrl}`} alt="cover-image" fill sizes="100%" className="object-cover" priority />
      <h1 className="z-10 text-white text-5xl font-bold tracking-widest">{title}</h1>

      {/* svg画像の上部分のhight...section全体の高さ - svg画像の下部分の高さ の値 */}
      <div className="absolute top-0 h-[400px] md:h-[320px] w-full bg-black/25" />
      {/* svg画像の下部分のhight...svg画像を作成した時に指定した高さと同じにする */}
      <div className="absolute bottom-0 h-[80px] w-full bg-[url('/svg/round.svg')] bg-black/25" />
    </div>
  )
}

export default FirstSection
