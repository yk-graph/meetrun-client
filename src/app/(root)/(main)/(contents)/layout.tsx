import { PostSearchModal, UserSearchModal } from '@/components/modal'
import { Header } from '@/components/template'
import { getAuthUser } from '@/services/user'

export default async function ContentsLayout({ children }: { children: React.ReactNode }) {
  const user = await getAuthUser()

  return (
    <>
      <PostSearchModal />
      <UserSearchModal />
      <Header user={user} />
      <div className="relative px-4 md:px-16 pb-16 md:pb-20 h-full">{children}</div>
    </>
  )
}
