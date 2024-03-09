import { Footer, Header } from '@/components/section'
import { LoginModal, RegisterModal } from '@/components/modal'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <LoginModal />
      <RegisterModal />
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  )
}
