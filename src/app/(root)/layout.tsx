import { LoginModal, PostEditModal, RegisterModal } from '@/components/modal'
import { PostButton } from '@/components/post'
import { Header } from '@/components/template'
import { getAuthUser } from '@/services/user'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getAuthUser()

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
