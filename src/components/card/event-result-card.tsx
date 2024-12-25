import Image from 'next/image'
import Link from 'next/link'

import { format } from 'date-fns'
import { toZonedTime } from 'date-fns-tz' // Tips: サーバーサイドで取得したUTCの日時を日本時間に変換するときはdate-fns-tzを使う
import { ja } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { EventResult } from '@/types'

interface Props {
  event: EventResult
}

export const EventResultCard = ({
  event,
  event: {
    gymProgram: { gym, program },
  },
}: Props) => {
  const jstDate = toZonedTime(event.startAt!, 'Asia/Tokyo')

  return (
    <div className="relative h-40 rounded-lg shadow-lg overflow-hidden hover:-translate-y-1 transform duration-300">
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
        <div className="absolute z-10 bottom-0 h-32 w-fit m-auto p-2 flex flex-col">
          <p className="text-white text-xs font-bold">{format(jstDate, 'MM/dd HH:mm (E)', { locale: ja })}</p>
          <div className="h-[1px] w-20 bg-white my-0.5" />
          <h3 className="text-white text-sm font-bold whitespace-pre-wrap line-clamp-3">{program.title}</h3>
          <p className="text-white text-xs">@MeetRun{gym.name}</p>
        </div>
      </Link>
    </div>
  )
}
