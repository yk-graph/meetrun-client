import { format } from 'date-fns'
import { ja } from 'date-fns/locale'
import Image from 'next/image'
import Link from 'next/link'

import { Avatar } from '@/components/image'
import { Badge } from '@/components/ui/badge'
import { PROGRAM_CATEGORY } from '@/constants'
import { PublishGymProgramsResult } from '@/types'

interface Props {
  program: PublishGymProgramsResult
}

export const ProgramIndexCard = ({ program }: Props) => {
  const queruParams = program.startAt
    ? `type=regular&date=${
        program.startAt.getMonth() + 1
      }-${program.startAt.getDate()}&week=${program.startAt.getDay()}&time=${program.startAt
        .getHours()
        .toString()
        .padStart(2, '0')}:${program.startAt.getMinutes().toString().padStart(2, '0')}`
    : `type=request`

  return (
    <div className="relative min-h-40 rounded-lg shadow-lg overflow-hidden hover:-translate-y-1 transform duration-300">
      <Link
        href={
          program.event
            ? `/gyms/${program.gymId}/${program.id}/${program.event.id}`
            : `/gyms/${program.gymId}/${program.id}?${queruParams}`
        }
      >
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
          <Badge variant={'white'}>{program.programFee}</Badge>
        </div>
        <div className="absolute z-10 inset-y-0 left-4 bottom-6 h-fit w-fit m-auto flex flex-col gap-y-1">
          <p className="text-white font-bold">
            {program.startAt ? format(program.startAt, 'MM/dd HH:mm (E)', { locale: ja }) : '参加リクエスト受付中！'}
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
