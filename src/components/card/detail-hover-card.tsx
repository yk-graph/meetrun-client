import Image from 'next/image'

interface Props {
  imageUrl?: string | null
  title?: string | null
  body?: string | null
}

export const DetailHoverCard = ({ imageUrl, title, body }: Props) => {
  return (
    <div className="relative aspect-video rounded-lg overflow-hidden group">
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt="おすすめ画像"
          fill
          sizes="100%"
          priority={true}
          className="absolute inset-0 object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gray-300" />
      )}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition group-hover:duration-300" />
      <div className="absolute z-10 inset-0 m-auto h-fit w-fit flex flex-col items-center gap-y-2 px-4">
        {title && (
          <p className="text-white text-center text-lg font-bold opacity-0 group-hover:opacity-100 group-hover:duration-300">
            {title}
          </p>
        )}
        {body && (
          <p className="text-white text-center whitespace-pre-wrap opacity-0 group-hover:opacity-100 group-hover:duration-300">
            {body}
          </p>
        )}
      </div>
    </div>
  )
}
