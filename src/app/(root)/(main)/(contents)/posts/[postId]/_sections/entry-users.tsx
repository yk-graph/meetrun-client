'use client'

import Image from 'next/image'

import { HeadingWithSubtitle, UserInfo } from '@/components/common'
import { SafeUser } from '@/types'

interface EntryUsersProps {
  users?: SafeUser[]
}

const USERS = [
  { id: '1', name: '山田太郎', gender: 2, age: 3, avatar: '/images/common/default-user.png' },
  { id: '2', name: '山田太郎', gender: 2, age: 3, avatar: '/images/common/default-user.png' },
  { id: '3', name: '山田太郎', gender: 2, age: 3, avatar: '/images/common/default-user.png' },
  { id: '4', name: '山田太郎', gender: 2, age: 3, avatar: '/images/common/default-user.png' },
  { id: '5', name: '山田太郎', gender: 2, age: 3, avatar: '/images/common/default-user.png' },
  { id: '6', name: '山田太郎', gender: 2, age: 3, avatar: '/images/common/default-user.png' },
  { id: '7', name: '山田太郎', gender: 2, age: 3, avatar: '/images/common/default-user.png' },
]

const EntryUsersSection = ({ users }: EntryUsersProps) => {
  return (
    <div className="py-10">
      <HeadingWithSubtitle title="参加する人" subtitle="member" center />

      <div className="flex flex-wrap gap-10 justify-center md:justify-normal w-full md:w-[600px] mx-auto">
        {USERS.map((user) => (
          <div key={user.id} className="w-[120px]">
            <Image
              src={user.avatar || '/images/common/default-user.png'}
              alt={user.name}
              width={120}
              height={120}
              className="rounded-full mx-auto mb-2"
            />
            <UserInfo name={user.name} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default EntryUsersSection
