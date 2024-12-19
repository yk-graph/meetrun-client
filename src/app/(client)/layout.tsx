import { getCurrentUser } from '@/actions'
import { Footer, Header } from '@/components/template'

export default async function ClientLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await getCurrentUser()

  return (
    <div className="min-h-full flex flex-col">
      <Header currentUser={currentUser.data} />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  )
}
