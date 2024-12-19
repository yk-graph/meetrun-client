import Image from 'next/image'
import Link from 'next/link'

import { Event, Gym } from '@prisma/client'

import { Avatar } from '@/components/image'
import { Badge } from '@/components/ui/badge'
import { PROGRAM_CATEGORY } from '@/constants'
import { GetProgramsResult } from '@/types'

interface Props {
  program: GetProgramsResult
}

export const ProgramIndexCard = ({ program }: Props) => {
  return (
    <div className="relative min-h-48 sm:min-h-60 rounded-lg shadow-lg overflow-hidden hover:-translate-y-1 transform duration-300">
      <Link href={`/programs/${program.id}`}>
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
        <div className="absolute z-10 inset-y-0 bottom-8 h-fit w-full m-auto px-4 flex flex-col gap-y-1">
          <h3 className="text-white font-bold whitespace-pre-wrap">{program.title}</h3>
        </div>
        <div className="absolute w-full bottom-2 flex items-center gap-x-4 px-4">
          <Avatar
            src={program.creator.avatarUrl || '/image/common/default-user.png'}
            alt={program.creator.name!}
            size="md"
          />
          <div className="flex-1 text-sm text-white">
            <p>{program.creator.name!}</p>
            <p className="line-clamp-1">{program.message}</p>
          </div>
        </div>
      </Link>
    </div>
  )
}
