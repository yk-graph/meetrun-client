import { getCurrentUser } from '@/actions'
import { Footer, Header } from '@/components/template'

export default async function ClientLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await getCurrentUser().then((res) => (res.success && res.data ? res.data : null))

  return (
    <div className="min-h-full flex flex-col">
      <Header currentUser={currentUser} />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  )
}
