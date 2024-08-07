import { ReactNode } from 'react'

import { EditModal } from '@/components/modal'
import { Footer, Header } from '@/components/template'

const AccountLayout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      {/* modal */}
      <EditModal />

      {/* contents */}
      <div className="h-full w-full relative flex flex-col">
        <Header />
        <div className="w-full flex-1">{children}</div>
        <Footer />
      </div>
    </>
  )
}

export default AccountLayout
