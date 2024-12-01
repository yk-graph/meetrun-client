import { AdminHeader, AdminSidebar } from '@/components/template'
import { SidebarProvider } from '@/components/ui/sidebar'

interface Props {
  children: React.ReactNode
}

export default function AdminLayout({ children }: Props) {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex flex-col min-h-screen w-full">
        <AdminHeader />
        <div className="p-4 flex-1">{children}</div>
      </main>
    </SidebarProvider>
  )
}
