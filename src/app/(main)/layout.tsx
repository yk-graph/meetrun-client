import { ReactNode } from 'react'

import { Footer, Header } from '@/components/template'
import { LoginModal, RegisterModal } from '@/components/modal'

const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      {/* modal */}
      <LoginModal />
      <RegisterModal />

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
