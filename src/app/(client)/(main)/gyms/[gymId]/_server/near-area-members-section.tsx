import Link from 'next/link'

import { Avatar, Heading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { UserIndexResponse } from '@/types'
import { generateUserIndexQuery } from '@/utils'

async function fetchUsers(searchParams: {
  prefectureCode: string
  cityCode: string
  take: string
}): Promise<UserIndexResponse[]> {
  const query = generateUserIndexQuery(searchParams)

  // 取得するときにtakeを指定して取得したいジムの件数を指定する
  const res = await fetch(`${process.env.API_URL}/users?${query}`, {
    cache: 'no-store',
  })

  return await res.json()
}

interface Props {
  prefectureCode: string
  cityCode: string
}

async function NearAreaMembersSection({ prefectureCode, cityCode }: Props) {
  const users = await fetchUsers({ prefectureCode, cityCode, take: '6' }) // 取得するときにtakeを指定して取得したいジムの件数を指定する

  if (!users.length) return null

  return (
    <section className="relative h-fit w-full z-10 bg-stone-50 m-container pt-8 pb-4">
      <Heading tag="h2" text="地元メンバー" subText="Near Area Members" />
      {!!users.length ? (
        <GridContainer minmax={120} gap={8}>
          {users.map((user) => (
            <Link key={user.id} href={`/users/${user.id}`} className="flex flex-col gap-y-2 items-center">
              <Avatar src={user.avatarUrl || '/image/common/default-user.png'} alt={user.name!} size="2xl" />
              <p className="text-sm text-slate-500 font-hPro6">{user.name}</p>
            </Link>
          ))}
        </GridContainer>
      ) : (
        <p className="text-sm">Coming Soon ... !</p>
      )}
    </section>
  )
}

export default NearAreaMembersSection
