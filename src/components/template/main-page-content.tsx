import Image from 'next/image'

interface MainPageContainerProps {
  coverImage: string
  title: string
  tagline?: string
  headContents?: React.ReactNode
}

export const MainPageContent = ({ coverImage, title, tagline, headContents }: MainPageContainerProps) => {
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
        <h2 className="text-3xl text-white text-center font-bold">{title}</h2>
        {tagline && <p className="whitespace-pre-line md:text-lg text-white text-center">{tagline}</p>}
        {headContents}
      </div>
    </div>
  )
}
