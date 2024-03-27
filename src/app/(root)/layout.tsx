import { LoginModal, PostEditModal, RegisterModal } from '@/components/modal'
import { PostButton } from '@/components/post'
import { Header } from '@/components/template'
import { auth } from '@/lib/auth'
import { getUserById } from '@/services/user'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  const user = session && (await getUserById(session.user.id))

  return (
    <div className="flex flex-col min-h-screen w-full">
      <LoginModal />
      <RegisterModal />
      <PostEditModal />
      <Header user={user} />
      {children}
      <PostButton user={user} />
    </div>
  )
}
