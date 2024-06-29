import { HeadingWithSubtitle } from '@/components/common'
import { SearchResult } from '@/components/user'
import { SafeUser } from '@/types'

interface UserIndexProps {
  userCount: number
  users: SafeUser[] | null
  hasParams: boolean
}

const UserIndex = ({ userCount, users, hasParams }: UserIndexProps) => {
  if (!users) {
    if (!hasParams) {
      return (
        <div className="pt-[520px] md:pt-[480px] pb-10">
          <HeadingWithSubtitle title="登録しているメンバー" subtitle="MeetRun members!" />
          該当するユーザーが見つかりませんでした
        </div>
      )
    } else {
      return (
        <div className="pt-[520px] md:pt-[480px] pb-10">
          <HeadingWithSubtitle title="登録しているメンバー" subtitle="MeetRun members!" />
          ユーザーが見つかりませんでした
        </div>
      )
    }
  }

  return (
    <div className="pt-[520px] md:pt-[480px] pb-10">
      <HeadingWithSubtitle title="登録しているメンバー" subtitle="MeetRun members!" />
      <SearchResult userCount={userCount} users={users} hasParams={hasParams} />
    </div>
  )
}

export default UserIndex
