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
    <div className="flex flex-col gap-y-4 md:gap-y-10 pb-4 md:pb-10">
      {/* FirstView */}
      <div className="h-96 w-full relative">
        <Image src={coverImage} alt="" layout="fill" objectFit="cover" className="absolute inset-0" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute z-10 inset-0 m-auto h-fit w-fit text-center">
          <p className="text-white">{title}</p>
          <p className="text-white">{tagline}</p>
          {headContents}
        </div>
      </div>

      {/* Contents */}
      <main className="flex flex-col gap-y-4 md:gap-y-10 px-4 md:px-10">{children}</main>
    </div>
  )
}
