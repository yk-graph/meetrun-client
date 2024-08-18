import { ReactNode } from 'react'

import { Footer, Header } from '@/components/template'
import { ContentModal, LoginModal, RegisterModal, UserSearchModal } from '@/components/modal'

const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      {/* modal */}
      <LoginModal />
      <RegisterModal />
      <ContentModal />
      <UserSearchModal />

      {/* contents */}
      <div className="h-full w-full relative flex flex-col">
        <Header />
        <div className="w-full flex-1">{children}</div>
        <Footer />
      </div>
    </>
  )
}

export default MainLayout
