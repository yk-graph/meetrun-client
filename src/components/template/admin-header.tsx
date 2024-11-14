import { SidebarTrigger } from '@/components/ui/sidebar'

export const AdminHeader = () => {
  return (
    <header className="h-16 flex items-center justify-between px-4 shadow-md">
      <SidebarTrigger />
    </header>
  )
}
