import { ReactNode } from 'react'

import { getCurrentUser } from '@/actions/users'
import { EditModal } from '@/components/modal'
import { Footer, Header } from '@/components/template'

const AccountLayout = async ({ children }: { children: ReactNode }) => {
  const currentUser = await getCurrentUser()

  return (
    <>
      {/* modal */}
      <EditModal />

      {/* contents */}
      <div className="h-full w-full relative flex flex-col">
        <Header currentUser={currentUser} />
        <div className="w-full flex-1">{children}</div>
        <Footer />
      </div>
    </>
  )
}

export default AccountLayout
