import { notFound } from 'next/navigation'

import { LoadingDot } from '@/components/common'
import { PageContainer } from '@/components/container'
import { UserTopContent } from '@/components/template'
import { type UserResponse } from '@/types'

import UserInfoSection from './_server/user-info-section'

interface Props {
  params: { userId: string }
}

async function fetchUser(userId: string): Promise<UserResponse | null> {
  const res = await fetch(`${process.env.API_URL}/users/${userId}`, {
    next: { revalidate: 60 },
  })
  return res.ok ? await res.json() : null
}

export default async function UserDetailPage({ params }: Props) {
  const user = await fetchUser(params.userId)

  if (!user) notFound()

  return (
    <PageContainer containerSize="sm" topContent={<UserTopContent user={user} />}>
      <UserInfoSection user={user} />
    </PageContainer>
  )
}
