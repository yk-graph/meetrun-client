import { redirect } from 'next/navigation'

import { ProfileEditModal } from '@/components/modal'
import { auth } from '@/lib/auth'

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()

  if (!session) {
    redirect('/')
  }

  return (
    <>
      <ProfileEditModal />
      <div className="h-80 w-full mb-10" />
      <div className="px-4 md:px-40 pb-16 md:pb-20">{children}</div>
    </>
  )
}
