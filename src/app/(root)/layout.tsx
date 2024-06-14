import { LoginModal, MeetModal, PostModal, RegisterModal } from '@/components/modal'
import { PostButton } from '@/components/post'
import { getAuthUser } from '@/services/user'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getAuthUser()

  return (
    <div className="min-h-screen w-full">
      <LoginModal />
      <RegisterModal />
      <MeetModal />
      <PostModal />
      {children}
      <PostButton user={user} />
    </div>
  )
}
