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
    title: 'Gym',
    links: [
      { title: 'Index', url: '/admin/gyms' },
      { title: 'Create', url: '/admin/gyms/new' },
    ],
  },
  {
    title: 'Program',
    links: [
      { title: 'Index', url: '/admin/programs' },
      { title: 'Create', url: '/admin/programs/new' },
    ],
  },
  {
    title: 'User',
    links: [
      { title: 'Index', url: '/admin/users' },
      { title: 'Create', url: '/admin/users/new' },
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
              <SidebarMenuItem className="my-2">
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
