import Image from 'next/image'
import Link from 'next/link'

interface MainPageContainerProps {
  coverImage: string
  title: string
  tagline?: string
  headContents?: React.ReactNode
  bottomContents?: React.ReactNode
  addProgram?: boolean
  gymId?: string
}

export const MainPageContent = ({
  coverImage,
  title,
  tagline,
  headContents,
  bottomContents,
  addProgram,
  gymId,
}: MainPageContainerProps) => {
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
      {bottomContents && <div className="absolute z-10 inset-x-0 bottom-4 m-auto h-fit w-fit">{bottomContents}</div>}
      {addProgram && (
        <div className="absolute bottom-[1000px] sm:bottom-4 right-4 h-fit w-fit bg-white/80 border-2 border-slate-700 rounded-xl p-1">
          <div className="flex flex-col items-center justify-center h-12 w-40 rounded-t-lg text-center">
            <p className="text-xs">このジムでプログラムを</p>
            <p className="text-xs">提供しませんか？</p>
          </div>
          <button className="flex items-center justify-center h-8 w-40 bg-slate-700 rounded-b-lg text-xs text-center text-white">
            <Link href={`/programs/new?gymId=${gymId}`}>プログラムを作る</Link>
          </button>
        </div>
      )}
    </div>
  )
}
