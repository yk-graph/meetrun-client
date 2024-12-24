import { EventModalProvider } from '@/providers/event-modal-provider'

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <EventModalProvider />
      <div className="h-full">{children}</div>
    </>
  )
}
