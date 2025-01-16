import {
  ChatModalProvider,
  EntryModalProvider,
  EventModalProvider,
  EventSearchModalProvider,
  UserModalProvider,
} from '@/providers'

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ChatModalProvider />
      <EntryModalProvider />
      <EventModalProvider />
      <EventSearchModalProvider />
      <UserModalProvider />
      <div className="h-full">{children}</div>
    </>
  )
}
