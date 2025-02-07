import Image from 'next/image'
import Link from 'next/link'

import { Avatar } from '@/components/common'
import { Badge } from '@/components/ui/badge'
import { PROGRAM_CATEGORY } from '@/constants'
import { ContentIndexResponse } from '@/types'

interface Props {
  content: ContentIndexResponse
}

export const ContentIndexCard = ({ content }: Props) => {
  return (
    <div className="relative min-h-56 rounded-lg shadow-lg overflow-hidden hover:-translate-y-1 transform duration-300">
      <Link href={`/contents/${content.id}`}>
        <Image
          src={content.program.imageUrl}
          alt={content.program.title}
          fill
          sizes="100%"
          priority
          className="absolute inset-0 object-cover"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute z-10 right-2 top-2 flex justify-end flex-wrap gap-2">
          <Badge variant={'white'}>{content.program.fee}</Badge>
          <Badge variant={'white'}>{PROGRAM_CATEGORY[content.program.category]}</Badge>
        </div>
        <div className="absolute z-10 inset-y-0 bottom-4 h-fit w-full m-auto px-4 flex flex-col gap-y-1">
          <h3 className="text-white font-bold whitespace-pre-wrap">{content.program.title}</h3>
          <div className="h-[1px] w-20 bg-white" />
          <p className="text-sm text-white">in {content.gym.location}</p>
        </div>
        <div className="absolute w-full bottom-2 flex items-center gap-x-4 px-4">
          <Avatar
            src={content.program.creator.avatarUrl || '/image/common/default-user.png'}
            alt={content.program.creator.name}
            size="sm"
          />
          <div className="flex-1 text-sm text-white">
            <p>{content.program.creator.name}</p>
            <p className="line-clamp-1">{content.program.message}</p>
          </div>
        </div>
      </Link>
    </div>
  )
}
