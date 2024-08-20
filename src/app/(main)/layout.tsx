import { ReactNode } from 'react'

import { getCurrentUser } from '@/actions/users'
import { ContentModal, GymModal, GymSearchModal, LoginModal, RegisterModal, UserSearchModal } from '@/components/modal'
import { Footer, Header } from '@/components/template'

const MainLayout = async ({ children }: { children: ReactNode }) => {
  const currentUser = await getCurrentUser()

  return (
    <>
      {/* modal */}
      <LoginModal />
      <RegisterModal />
      <ContentModal />
      <UserSearchModal />
      <GymModal />
      <GymSearchModal />

      {/* contents */}
      <div className="h-full w-full relative flex flex-col">
        <Header currentUser={currentUser} />
        <div className="w-full flex-1">{children}</div>
        <Footer />
      </div>
    </>
  )
}

export default MainLayout
