import { AdminHeader, AdminSidebar } from '@/components/template'
import { SidebarProvider } from '@/components/ui/sidebar'

interface Props {
  children: React.ReactNode
}

export default async function AdminLayout({ children }: Props) {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex flex-col min-h-screen h-full w-full min-w-[720px] overflow-x-auto">
        <AdminHeader />
        <div className="p-8 flex-1">{children}</div>
      </main>
    </SidebarProvider>
  )
}
