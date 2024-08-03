import { ReactNode } from 'react'

import { Footer, Header } from '@/components/common'

const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="h-full w-full relative flex flex-col">
      <Header />
      <main className="w-full flex-1">{children}</main>
      <Footer />
    </div>
  )
}

export default MainLayout
