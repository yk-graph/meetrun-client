import { LoginModal, RegisterModal } from '@/components/modal'
import { Footer, Header } from '@/components/template'
import { auth } from '@/lib/auth'
import { getUserById } from '@/services/user'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  const user = session && (await getUserById(session.user.id))

  return (
    <div className="flex flex-col min-h-screen w-full">
      <LoginModal />
      <RegisterModal />
      <Header user={user} />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  )
}
