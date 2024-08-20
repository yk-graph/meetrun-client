import Image from 'next/image'
import { ReactNode } from 'react'

interface MainPageContainerProps {
  coverImage: string
  title: string
  tagline?: string
  headContents?: ReactNode
  children: ReactNode
}

export const MainPageContainer = ({ coverImage, title, tagline, headContents, children }: MainPageContainerProps) => {
  return (
    <div className="flex flex-col gap-y-10 pb-10">
      {/* FirstView */}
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
        <div className="absolute z-10 inset-0 m-auto h-fit w-fit flex flex-col items-center gap-y-2 px-4 md:px-10">
          <h2 className="text-3xl text-white text-center font-bold">{title}</h2>
          {tagline && <p className="whitespace-pre-line md:text-lg text-white text-center">{tagline}</p>}
          {headContents}
        </div>
      </div>

      {/* Contents */}
      <main className="flex flex-col gap-y-10 px-4 md:px-10">{children}</main>
    </div>
  )
}
