import { Footer } from '@/components/common'
import { auth } from '@/lib/auth'

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()

  return (
    <div className="flex flex-col min-h-screen w-full">
      <header> {JSON.stringify(session)}</header>
      <div className="flex-1 flex justify-center items-center px-4 md:px-16">
        <div className="w-full max-w-md">{children}</div>
      </div>
      <Footer />
    </div>
  )
}
