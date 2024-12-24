import Image from 'next/image'
import Link from 'next/link'

import { format } from 'date-fns'
import { toZonedTime } from 'date-fns-tz' // Tips: サーバーサイドで取得したUTCの日時を日本時間に変換するときはdate-fns-tzを使う
import { ja } from 'date-fns/locale'

import { Avatar } from '@/components/image'
import { Badge } from '@/components/ui/badge'
import { EventResult } from '@/types'

interface Props {
  event: EventResult
}

export const EventIndexCard = ({
  event,
  event: {
    gymProgram: { gym, program },
  },
}: Props) => {
  const jstDate = toZonedTime(event.startAt!, 'Asia/Tokyo')

  return (
    <div className="relative h-48 rounded-lg shadow-lg overflow-hidden hover:-translate-y-1 transform duration-300">
      <Link href={`/gyms/${gym.id}/${program.id}/${event.calenderCode}`}>
        <Image
          src={program.imageUrl}
          alt={program.title}
          fill
          sizes="100%"
          priority
          className="absolute inset-0 object-cover"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute z-10 right-2 top-2 flex justify-end flex-wrap gap-2">
          <Badge variant={'white'}>{event.eventFee}</Badge>
        </div>
        <div className="absolute z-10 inset-y-0 left-4 bottom-8 h-fit w-fit m-auto flex flex-col gap-y-1">
          <p className="text-white text-sm font-bold">{format(jstDate, 'MM/dd HH:mm (E)', { locale: ja })}</p>
          <div className="h-[1px] w-20 bg-white" />
          <h3 className="text-white font-bold whitespace-pre-wrap">{program.title}</h3>
          <p className="text-white text-sm">@MeetRun{gym.name}</p>
        </div>
        <div className="absolute left-4 bottom-2 flex items-center">
          <Avatar
            src={program.creator.avatarUrl || '/image/common/default-user.png'}
            alt={program.creator.name!}
            size="sm"
          />
          <div className="flex-1 text-sm text-white px-4">
            <p>{program.creator.name!}</p>
            <p className="line-clamp-1">{program.message}</p>
          </div>
        </div>
      </Link>
    </div>
  )
}
