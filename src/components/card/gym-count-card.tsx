import Image from 'next/image'

interface Props {
  prefecture: string
  fileName: string
  count: number
}

export const GymCountCard = ({ prefecture, fileName, count }: Props) => {
  return (
    <div className="relative h-16 w-[calc(50%-8px)] sm:w-full rounded-lg bg-slate-300 overflow-hidden">
      <Image
        src={`/image/common/${fileName}`}
        alt="カバー画像"
        fill
        sizes="100%"
        priority
        className="absolute inset-0 object-cover"
      />
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute z-10 inset-0 m-auto h-fit w-fit flex flex-col sm:flex-row items-center justify-between gap-x-4 px-4">
        <p className="text-sm text-white font-bold">{prefecture}</p>
        <p className="text-sm text-white font-bold">{count}ヶ所</p>
      </div>
    </div>
  )
}
