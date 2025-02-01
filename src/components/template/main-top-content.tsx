import Image from 'next/image'
import Link from 'next/link'

interface Props {
  coverImage: string
  title: string
  headContents?: React.ReactNode
  bottomContents?: React.ReactNode
}

export const MainTopContent = ({ coverImage, title, headContents, bottomContents }: Props) => {
  return (
    <div className="h-96 w-full relative">
      <Image
        src={coverImage}
        alt="カバー画像"
        fill
        sizes="100%"
        priority={true}
        className="absolute inset-0 object-cover"
      />
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute z-10 inset-0 m-auto h-fit w-fit m-container flex flex-col items-center gap-y-2">
        <h2 className="sm:leading-[2.75rem] text-2xl sm:text-3xl text-white text-center font-bold whitespace-pre-wrap">
          {title}
        </h2>
        {headContents}
      </div>
      {bottomContents && <div className="absolute z-10 inset-x-0 bottom-4 m-auto h-fit w-fit">{bottomContents}</div>}
    </div>
  )
}
