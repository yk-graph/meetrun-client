import { Header } from '@/components/common'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full w-full">
      <Header />
      {children}
    </div>
  )
}
