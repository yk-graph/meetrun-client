import { getCurrentUser, getUnReadNoticeCount } from '@/actions'
import { Header } from '@/components/template'
import { redirect } from 'next/navigation'

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await getCurrentUser()

  if (!currentUser.success || !currentUser.data) {
    redirect('/')
  }

  const noticeCount = await getUnReadNoticeCount(currentUser.data.id).then((res) =>
    res.success && res.data ? res.data : null,
  )

  return (
    <div className="min-h-full flex flex-col">
      <Header currentUser={currentUser.data} noticeCount={noticeCount} />
      <div className="flex-1">{children}</div>
    </div>
  )
}
