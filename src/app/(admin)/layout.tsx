import { ReactNode } from 'react'

import { getCurrentUser } from '@/actions/users'
import { NavMenu } from '@/app/(admin)/_components/navigation'

const AdminLayout = async ({ children }: { children: ReactNode }) => {
  const currentUser = await getCurrentUser()

  return (
    <div className="h-screen w-screen flex bg-slate-100">
      <aside className="h-full w-64 border shadow-md py-6 px-4 overflow-y-scroll">
        <NavMenu />
      </aside>
      <main className="h-full flex-1 p-6 overflow-x-scroll">
        <div className="w-full min-w-[960px]">{children}</div>
      </main>
    </div>
  )
}

export default AdminLayout
