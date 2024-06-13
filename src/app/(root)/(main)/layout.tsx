import { PostSearchModal } from '@/components/modal'

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PostSearchModal />
      <div className="relative px-4 md:px-16 pb-16 md:pb-20 h-full">{children}</div>
    </>
  )
}
