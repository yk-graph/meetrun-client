import { redirect } from 'next/navigation'

import { FirstViewPage } from './_sections'

import { auth } from '@/lib/auth'
import { getUserById } from '@/services/user'

export default async function ProfilePage() {
  const session = await auth()

  if (!session) {
    redirect('/')
  }

  const user = await getUserById(session.user.id!)

  if (!user) {
    throw new Error('ユーザーの情報が取得できませんでした')
  }

  return (
    <>
      <FirstViewPage user={user} />
    </>
  )
}
