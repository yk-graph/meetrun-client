import { redirect } from 'next/navigation'

import { getIsAdmin } from '@/actions'
import { AdminHeader, AdminSidebar } from '@/components/template'
import { SidebarProvider } from '@/components/ui/sidebar'

interface Props {
  children: React.ReactNode
}

export default async function AdminLayout({ children }: Props) {
  const isAdmin = await getIsAdmin()

  if (!isAdmin) {
    redirect('/')
  }

  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex flex-col min-h-screen h-full w-full">
        <AdminHeader />
        <div className="p-8 flex-1 min-w-[720px] overflow-x-auto">{children}</div>
      </main>
    </SidebarProvider>
  )
}
