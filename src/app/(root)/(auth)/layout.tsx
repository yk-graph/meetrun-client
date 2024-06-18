import { redirect } from 'next/navigation'

import { ProfileEditModal } from '@/components/modal'
import { Header } from '@/components/template'
import { auth } from '@/lib/auth'
import { getUserById } from '@/services/user'

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  const user = session && (await getUserById(session.user.id)) // AccountLayoutでsessionがnullの場合はリダイレクトされるため、ここでsessionがundefinedの場合は考慮しなくて良い

  if (!user) {
    redirect('/')
  }

  return (
    <>
      <ProfileEditModal />
      <Header />
      <div className="h-80 w-full mb-10" />
      <div className="px-4 md:px-40 pb-16 md:pb-20">{children}</div>
    </>
  )
}
