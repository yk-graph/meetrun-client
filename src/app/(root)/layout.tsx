import { Header } from '@/components/common'
import { auth } from '@/lib/auth'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()

  return (
    <div className="min-h-full w-full">
      <Header />
      {JSON.stringify(session)}
      {children}
    </div>
  )
}
