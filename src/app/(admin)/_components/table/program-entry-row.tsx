import Link from 'next/link'

import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  TABLE_DATA_WIDTH_DETAIL,
  TABLE_DATA_WIDTH_START_DATE,
  TABLE_DATA_WIDTH_STATUS,
  TABLE_DATA_WIDTH_USER,
} from '@/constants'
import { EntryStatus } from '@/enums'
import { FetchProgramEntryType } from '@/types'
import { formatJstDate } from '@/utils'

interface ProgramEntryRowProps {
  entry: FetchProgramEntryType
}

export const ProgramEntryRow = ({ entry }: ProgramEntryRowProps) => {
  return (
    <div className="w-full bg-white rounded-md py-2 px-4 flex items-center gap-4">
      <div className={`text-sm w-${TABLE_DATA_WIDTH_STATUS}`}>
        <Badge>{EntryStatus[entry.status]}</Badge>
      </div>

      <div className={`text-sm w-${TABLE_DATA_WIDTH_START_DATE}`}>
        {entry.startDate ? (
          formatJstDate({ date: entry.startDate })
        ) : (
          <span className="text-yellow-700 font-bold">日程未設定</span>
        )}
      </div>

      <div className="text-sm flex-1 max-w-96">
        <Link href={`/admin/gyms?id=${entry.programId}`}>MeetRun{entry.program.title}</Link>
      </div>

      <div className={`text-sm flex items-center justify-center gap-x-2 w-${TABLE_DATA_WIDTH_USER}`}>
        <Avatar className="h-8 w-8">
          <AvatarImage src={entry.user.avatarUrl || '/images/common/default-user.png'} alt="avatar" />
        </Avatar>
        <Link href={`/admin/users?id=${entry.userId}`}>{entry.user.name}</Link>
      </div>

      <div className={`w-${TABLE_DATA_WIDTH_DETAIL}`}>
        <Link href={`/admin/entries/gym/${entry.id}`}>
          <Button variant={'ghost'} size={'sm'}>
            詳細
          </Button>
        </Link>
      </div>
    </div>
  )
}
