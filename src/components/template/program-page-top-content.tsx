import Image from 'next/image'

interface Props {
  coverImage: string
  title: string
  headline: string
  description?: string
  bottomContents?: React.ReactNode
}

export const ProgramPageTopContent = ({ coverImage, title, headline, description, bottomContents }: Props) => {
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
        <p className="text-base sm:text-lg text-white font-bold text-center">{headline}</p>
        <h2 className="text-2xl sm:text-3xl text-white text-center font-bold">{title}</h2>
        {description && <p className="whitespace-pre-wrap text-white text-center">{description}</p>}
      </div>
      {bottomContents && <div className="absolute z-10 inset-x-0 bottom-4 m-auto h-fit w-fit">{bottomContents}</div>}
    </div>
  )
}
