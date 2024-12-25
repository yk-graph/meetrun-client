import { EntryModalProvider, EventModalProvider, UserModalProvider } from '@/providers'

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <EntryModalProvider />
      <EventModalProvider />
      <UserModalProvider />
      <div className="h-full">{children}</div>
    </>
  )
}
