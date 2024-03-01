import { redirect } from 'next/navigation'

import { auth } from '@/lib/auth'
import { ProfileEditModal } from '@/components/modal'

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()

  if (!session) {
    redirect('/')
  }

  return (
    <div className="relative px-16">
      <ProfileEditModal />
      {children}
    </div>
  )
}
