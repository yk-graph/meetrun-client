import { Header } from '@/components/common'
import { LoginModal, RegisterModal } from '@/components/modal'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full w-full">
      <LoginModal />
      <RegisterModal />
      <Header />
      {children}
    </div>
  )
}
