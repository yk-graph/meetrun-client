import { Header } from '@/components/header'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="w-full">
      <Header />
      <main className="flex min-h-screen flex-col justify-between px-24 py-8">
        {children}
      </main>
    </div>
  )
}
