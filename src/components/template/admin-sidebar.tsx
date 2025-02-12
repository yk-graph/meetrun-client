import Link from 'next/link'

import { logout } from '@/actions'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'

// Menu items.
const items = [
  {
    title: 'ジム',
    links: [
      { title: 'ジム一覧', url: '/admin/gyms' },
      { title: '新規作成', url: '/admin/gyms/new' },
    ],
  },
  {
    title: 'プログラム',
    links: [
      { title: 'プログラム一覧', url: '/admin/programs' },
      { title: '新規作成', url: '/admin/programs/new' },
    ],
  },
  {
    title: 'ユーザー',
    links: [
      { title: 'ユーザー一覧', url: '/admin/users' },
      { title: 'ユーザー登録', url: '/admin/users/new' },
    ],
  },
]

export const AdminSidebar = () => {
  return (
    <Sidebar>
      <SidebarContent className="h-full flex flex-col justify-between">
        <SidebarGroup>
          <SidebarGroupLabel className="h-14 text-lg font-bold">
            <Link href={'/admin'}>Admin</Link>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <Accordion key={item.title} type="single" collapsible>
                  <AccordionItem value={item.title}>
                    <AccordionTrigger>{item.title}</AccordionTrigger>
                    <AccordionContent>
                      {item.links.map((link) => (
                        <SidebarMenuItem key={link.title} className="my-2">
                          <SidebarMenuButton asChild>
                            <Link href={link.url}>{link.title}</Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href={'/'}>
                    <button>TOP page</button>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href={'/gyms'}>
                    <button>Map</button>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <form action={logout}>
                    <button>Logout</button>
                  </form>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
