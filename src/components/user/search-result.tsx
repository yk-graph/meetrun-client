import Image from 'next/image'

import { UserInfo } from '@/components/common'
import SearchTermLabels from '@/components/user/search-term-labels'
import { SafeUser } from '@/types'
import Link from 'next/link'

interface SearchResultProps {
  userCount: number
  users: SafeUser[]
  hasParams: boolean
}

const SearchResult = ({ userCount, users, hasParams }: SearchResultProps) => {
  console.log(users)

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h3 className="text-lg font-bold">{userCount}名のメンバーがヒットしました</h3>

        {hasParams && (
          <div className="flex items-center gap-x-4">
            <div className="h-[1px] w-16 bg-slate-300" />
            <p className="text-sm font-bold text-slate-500">絞り込み条件</p>
            <div className="h-[1px] w-16 bg-slate-300" />
          </div>
        )}

        <SearchTermLabels />
      </div>

      <div className="flex flex-wrap gap-10 justify-center md:justify-normal w-full mx-auto">
        {users.map((user) => (
          <div key={user.id} className="w-[120px]">
            <Link href={`/users/${user.id}`}>
              <div key={user.id} className="h-[120px] w-full rounded-full overflow-hidden relative mb-2">
                <Image
                  src={user.avatar || '/images/common/default-user.png'}
                  alt={user.name}
                  fill
                  sizes="120px"
                  className="object-cover cursor-pointer hover:scale-110 transition-transform duration-300"
                />
              </div>
            </Link>
            <UserInfo
              name={user.name}
              age={user.age}
              gender={user.gender}
              jobs={user.jobs?.map((job) => job.jobId)}
              displaySns={false}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default SearchResult
