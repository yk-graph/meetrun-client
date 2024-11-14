import { getCurrentUser } from '@/actions'
import { Header } from '@/components/template'

export default async function ClientLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await getCurrentUser()

  return (
    <div className="min-h-full flex flex-col">
      <Header currentUser={currentUser.user} />
      <div className="flex-1">{children}</div>
      <footer className="l-container h-20">Footer</footer>
    </div>
  )
}
