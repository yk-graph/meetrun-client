import { redirect } from 'next/navigation'

import { AdminHeader, AdminSidebar } from '@/components/template'
import { SidebarProvider } from '@/components/ui/sidebar'
import { auth } from '@/lib/auth'

interface Props {
  children: React.ReactNode
}

export default async function AdminLayout({ children }: Props) {
  const session = await auth()

  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/')
  }

  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex flex-col min-h-screen h-full w-full min-w-[720px] overflow-x-auto bg-white">
        <AdminHeader />
        <div className="p-8 flex-1">{children}</div>
      </main>
    </SidebarProvider>
  )
}
