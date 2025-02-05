import { cn } from '@/lib/utils'
import Image from 'next/image'

interface Props {
  coverImage: string
  title: string
  containerPCHeight?: 'sm' | 'md' | 'lg'
  spFullHeight?: boolean
  headContents?: React.ReactNode
  bottomContents?: React.ReactNode
}

export const MainTopContent = ({
  coverImage,
  title,
  containerPCHeight = 'lg',
  spFullHeight = false,
  headContents,
  bottomContents,
}: Props) => {
  const heightMap = {
    sm: {
      default: 'h-48',
      fullHeight: 'h-svh sm:h-48',
    },
    md: {
      default: 'h-72',
      fullHeight: 'h-svh sm:h-72',
    },
    lg: {
      default: 'h-96',
      fullHeight: 'h-svh sm:h-96',
    },
  } as const

  return (
    <div
      className={cn(
        'w-full relative',
        spFullHeight ? heightMap[containerPCHeight].fullHeight : heightMap[containerPCHeight].default,
      )}
    >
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
      {bottomContents && <div className="absolute z-10 inset-x-0 bottom-6 m-auto h-fit w-fit">{bottomContents}</div>}
    </div>
  )
}
