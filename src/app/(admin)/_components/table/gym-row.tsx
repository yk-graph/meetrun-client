import Link from 'next/link'

import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  TABLE_DATA_WIDTH_INDEX_GYM_BUTTONS,
  TABLE_DATA_WIDTH_INDEX_GYM_NAME,
  TABLE_DATA_WIDTH_INDEX_GYM_PREFCITY,
  TABLE_DATA_WIDTH_USER,
} from '@/constants'
import { City, Prefecture } from '@/enums'
import { FetchAdminGymType } from '@/types'

interface GymRowProps {
  gym: FetchAdminGymType
}

export const GymRow = ({ gym }: GymRowProps) => {
  console.log('gym:', gym)

  return (
    <div className="w-full bg-white rounded-md py-2 px-4 flex items-center gap-4">
      <div className={`text-sm w-${TABLE_DATA_WIDTH_INDEX_GYM_NAME}`}>MeetRun{gym.name}</div>

      <div className={`text-sm flex items-center gap-x-2 w-${TABLE_DATA_WIDTH_USER}`}>
        <Avatar className="h-8 w-8">
          <AvatarImage src={gym.owner?.avatarUrl || '/images/common/default-user.png'} alt="avatar" />
        </Avatar>
        {gym.owner ? <Link href={`/admin/users?id=${gym.ownerId}`}>{gym.owner?.name}</Link> : 'MeetRun公式'}
      </div>

      <div className={`text-sm w-${TABLE_DATA_WIDTH_INDEX_GYM_PREFCITY}`}>
        {Prefecture[gym.prefectureId]} {City[gym.cityId]}
      </div>

      <div className="text-sm flex-1 min-w-40">{gym.location || '未設定'}</div>
      <div className="text-sm flex-1 min-w-40">{gym.access || '未設定'}</div>

      <div className={`flex gap-x-4 w-${TABLE_DATA_WIDTH_INDEX_GYM_BUTTONS}`}>
        <Link href={`/gyms/${gym.id}`}>
          <Button variant={'secondary'} size={'sm'}>
            表示
          </Button>
        </Link>
        <Link href={`/admin/gyms/${gym.id}/edit`}>
          <Button variant={'secondary'} size={'sm'}>
            編集
          </Button>
        </Link>
      </div>
    </div>
  )
}
