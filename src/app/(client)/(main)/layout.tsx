import { getCurrentUser } from '@/actions'
import { ContentSearchModal, EntryContentModal, ProgramSearchModal, UserSearchModal } from '@/components/modal'
import { Footer, Header } from '@/components/template'

export default async function ClientMainLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await getCurrentUser().then((res) => (res.success && res.data) || null)

  return (
    <>
      {/* modal */}
      <ProgramSearchModal />
      <ContentSearchModal />
      <UserSearchModal />
      <EntryContentModal />

      {/* contents */}
      <div className="min-h-full flex flex-col">
        <Header currentUser={currentUser} />
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
    </>
  )
}
