import { redirect } from 'next/navigation'

import { FirstViewSection, HistorySection } from '@/components/mypage'
import { getAuthUser } from '@/services/user'

export default async function HistoryPage() {
  const user = await getAuthUser() // AccountLayoutでsessionがnullの場合はリダイレクトされるため、ここでsessionがundefinedの場合は考慮しなくて良い

  if (!user) {
    redirect('/')
  }

  return (
    <>
      <FirstViewSection user={user} />
      <HistorySection />
    </>
  )
}
