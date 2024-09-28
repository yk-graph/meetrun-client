import Image from 'next/image'
import Link from 'next/link'

import { LinkChatRoomButton, ProgramCancelButton } from '@/components/action-button'
import { FetchProgramEntryType } from '@/types'
import { formatJstString } from '@/utils'

interface ProgramEntryCardProps {
  entry: FetchProgramEntryType
}

export const ProgramEntryCard = ({ entry }: ProgramEntryCardProps) => {
  const { startDate, status } = entry

  return (
    <Link href={`/programs/${entry.programId}`} className="flex w-full bg-white rounded-md shadow-lg">
      <div className="relative w-24 sm:w-40 rounded-l-md">
        <Image
          src={entry.program.imageUrl}
          alt="プログラム画像"
          fill
          sizes="100%"
          priority={true}
          className="absolute inset-0 object-cover rounded-l-md"
        />
        <div className="absolute inset-0 bg-black/25 rounded-l-md" />
        <div className="absolute inset-0 h-fit w-fit m-auto text-white text-center font-bold leading-4">
          {startDate ? (
            formatJstString({ date: startDate })
          ) : (
            <p className="text-sm font-bold text-white">日程未確定</p>
          )}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 flex-1 py-2 px-4">
        <div className="sm:flex-1">
          <p className="font-bold text-slate-500">{entry.program.title}</p>
        </div>
        <div className="w-full sm:w-fit flex gap-x-2">
          <LinkChatRoomButton chatRoomUrl={null} className="w-full" />
          {<ProgramCancelButton programId={entry.programId} className="w-full" />}
        </div>
      </div>
    </Link>
  )
}
