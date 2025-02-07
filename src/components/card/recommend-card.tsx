import Image from 'next/image'

import { SmallHeading } from '@/components/common'

interface Props {
  imageUrl?: string | null
  title?: string | null
  body?: string | null
}

export const RecommendCard = ({ imageUrl, title, body }: Props) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="relative w-full sm::w-1/3 aspect-video rounded-lg overflow-hidden">
        {imageUrl ? (
          <Image src={imageUrl} alt="おすすめ画像" fill sizes="100%" priority className="object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gray-300" />
        )}
      </div>
      <div className="w-full sm:w-2/3 space-y-1">
        {title && <SmallHeading title={title} />}
        {body && <p className="text-sm whitespace-pre-wrap">{body}</p>}
      </div>
    </div>
  )
}
