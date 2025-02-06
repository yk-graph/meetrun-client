import Image from 'next/image'

import { ConnectContentButton, DisconnectContentButton } from '@/components/action'
import { Avatar } from '@/components/common'
import { Badge } from '@/components/ui/badge'
import { PROGRAM_CATEGORY } from '@/constants'
import { ProgramIndexResponse } from '@/types'
import Link from 'next/link'

interface Props {
  program: ProgramIndexResponse
  gymId: string
  actionType: 'connect' | 'disconnect'
}

export const ProgramContentRow = ({ program, gymId, actionType }: Props) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-x-8">
        <Link href={`/admin/programs/${program.id}/edit`} className="flex items-center gap-x-4">
          <div className="relative h-12 w-24 rounded-md overflow-hidden">
            <Image
              src={program.imageUrl}
              alt={program.title}
              fill
              sizes="100%"
              priority={true}
              className="absolute inset-0 object-cover"
            />
          </div>
          <p className="text-sm whitespace-pre-wrap w-80">{program.title}</p>
        </Link>
        <div className="w-36">
          <Badge variant={'outline'}>{PROGRAM_CATEGORY[program.category]}</Badge>
        </div>
        <div className="flex items-center space-x-2">
          <Avatar src={program.creator.avatarUrl} alt="アバター画像" />
          <p className="text-sm">{program.creator.name}</p>
        </div>
      </div>
      {actionType === 'connect' && <ConnectContentButton gymId={gymId} programId={program.id} />}
      {actionType === 'disconnect' && <DisconnectContentButton gymId={gymId} programId={program.id} />}
    </div>
  )
}
