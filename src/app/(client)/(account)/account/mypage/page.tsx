import { redirect } from 'next/navigation'

import { getCurrentUser } from '@/actions'
import { PageContainer } from '@/components/container'
import { UserDetailTopContent } from '@/components/template'
import { type UserResponse } from '@/types'

import UserInfoSection from './_server/user-info-section'
import Link from 'next/link'

async function fetchUser(userId: string): Promise<UserResponse | null> {
  const res = await fetch(`${process.env.API_URL}/users/${userId}`, {
    next: { revalidate: 60 },
  })
  return res.ok ? await res.json() : null
}

export default async function AccountMyPage() {
  const currentUser = await getCurrentUser().then((res) => (res.success ? res.data : null))
  const user = await fetchUser(currentUser!.id)

  if (!user) {
    redirect('/')
  }

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <UserDetailTopContent
          user={user}
          actionButton={
            <button className="text-xs text-white font-hPro6 border border-white rounded-md py-1 px-2 hover:bg-white/25 duration-100">
              <Link href={'/account/edit'}>編集</Link>
            </button>
          }
        />
      }
    >
      <UserInfoSection user={user} />
    </PageContainer>
  )
}
