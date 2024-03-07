import { Header } from '@/components/common'

export default function PasswordLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="min-h-screen w-full flex items-center justify-center">{children}</div>
    </>
  )
}
