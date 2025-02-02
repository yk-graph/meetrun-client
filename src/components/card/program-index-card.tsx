import Image from 'next/image'
import Link from 'next/link'

import { Avatar } from '@/components/common'
import { Badge } from '@/components/ui/badge'
import { JOB, PROGRAM_CATEGORY } from '@/constants'
import { ProgramIndexResponse } from '@/types'

interface Props {
  program: ProgramIndexResponse
}

export const ProgramIndexCard = ({ program }: Props) => {
  return (
    <div className="rounded-lg shadow-lg overflow-hidden bg-white hover:-translate-y-1 transform duration-300">
      <Link href={`/programs/${program.id}`}>
        <div className="relative h-48">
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
          <div className="absolute z-10 inset-y-0 h-fit w-full m-auto px-4 flex flex-col gap-y-1">
            <h3 className="text-white font-bold whitespace-pre-wrap">{program.title}</h3>
            <div className="h-[1px] w-20 bg-white" />
            <p className="text-sm text-white">{program.fee}</p>
          </div>
        </div>
      </Link>
      <div className="h-min-40">
        <div className="flex flex-col gap-y-4 p-4">
          <div className="flex items-center gap-4">
            <Avatar src={program.creator.avatarUrl} alt={program.creator.name} size={'xl'} />
            <div className="flex flex-col gap-y-1">
              <h3 className="text-sm text-stone-500">プログラム提供者</h3>
              <div className="h-[1px] w-20 bg-stone-200" />
              <div className="space-y-0">
                <p className="text-sm">{program.creator.name}</p>
                <p className="text-sm">{JOB[program.creator.job]}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-y-1">
            <h3 className="text-sm text-stone-500">プログラム概要</h3>
            <div className="h-[1px] w-20 bg-stone-200" />
            <p className="text-sm whitespace-pre-wrap">{program.description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
