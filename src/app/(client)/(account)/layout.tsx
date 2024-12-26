import { getCurrentUser } from '@/actions'
import { Footer, Header } from '@/components/template'
import { redirect } from 'next/navigation'

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await getCurrentUser()

  if (!currentUser.success || !currentUser.data) {
    redirect('/')
  }

  return (
    <div className="min-h-full flex flex-col">
      <Header currentUser={currentUser.data} />
      <div className="flex-1">{children}</div>
    </div>
  )
}
