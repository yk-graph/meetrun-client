import { ReactNode } from 'react'

import { getCurrentUser } from '@/actions/users'
import { NavMenu } from '@/app/(admin)/_components/navigation'

const AdminLayout = async ({ children }: { children: ReactNode }) => {
  const currentUser = await getCurrentUser()

  return (
    <div className="h-screen w-screen flex bg-slate-100">
      <aside className="h=full w-64 border shadow-md py-6 px-4 overflow-y-auto">
        <NavMenu />
      </aside>
      <main>{children}</main>
    </div>
  )
}

export default AdminLayout
