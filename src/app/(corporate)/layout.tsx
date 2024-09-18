import { ReactNode } from 'react'

import { getCurrentUser } from '@/actions/users'
import { Footer, Header } from '@/components/template'

const CorporateLayout = async ({ children }: { children: ReactNode }) => {
  const currentUser = await getCurrentUser()

  return (
    <div className="h-full w-full relative flex flex-col">
      <Header currentUser={currentUser} />
      <div className="w-full flex-1">{children}</div>
      <Footer />
    </div>
  )
}

export default CorporateLayout
