import Image from 'next/image'
import Link from 'next/link'

import { Event } from '@prisma/client'
import { format } from 'date-fns'
import { ja } from 'date-fns/locale'

import { Avatar } from '@/components/image'
import { Badge } from '@/components/ui/badge'
import { PROGRAM_CATEGORY, WEEKDAY } from '@/constants'
import { GymProgramResult } from '@/types'

interface Props {
  gymProgram: GymProgramResult
  event?: Event
}

export const ProgramIndexCard = ({ gymProgram: { gym, program }, event }: Props) => {
  const linkTo =
    (program.type === 'REGULAR' || program.type === 'REQUEST') && !event
      ? `/gyms/${gym.id}/${program.id}`
      : (program.type === 'REQUEST' || program.type === 'SPOT') && event
      ? `/gyms/${gym.id}/${program.id}/${event.calenderCode}`
      : null

  return (
    <div className="relative min-h-40 rounded-lg shadow-lg overflow-hidden hover:-translate-y-1 transform duration-300">
      <Link href={`/gyms/${gym.id}/${program.id}`}>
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
          <Badge variant={'white'}>{PROGRAM_CATEGORY[program.category]}</Badge>
        </div>
        <div className="absolute z-10 inset-y-0 left-4 bottom-6 h-fit w-fit m-auto flex flex-col gap-y-1">
          <p className="text-white font-bold">
            {program.type === 'REGULAR' &&
              program.schedule &&
              !event &&
              `毎週 ${program.schedule.weekdays
                .map((week) => WEEKDAY[week as keyof typeof WEEKDAY])
                .join(',')} 曜日開催`}
            {program.type === 'REQUEST' && !event && 'リクエスト受付中'}
            {(program.type === 'REQUEST' || program.type === 'SPOT') &&
              event &&
              format(event.startAt!, 'MM/dd HH:mm (E)', { locale: ja })}
          </p>
          <div className="w-20 border" />
          <h3 className="text-white font-bold">{program.title}</h3>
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
