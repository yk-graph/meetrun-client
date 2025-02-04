import Link from 'next/link'
import Image from 'next/image'

import { getCurrentUser } from '@/actions'
import { Footer } from '@/components/template'

export default async function ClientAuthLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await getCurrentUser().then((res) => (res.success && res.data) || null)

  return (
    <div className="min-h-full flex flex-col">
      <header className="l-container h-14 w-full fixed flex justify-between items-center z-20">
        <Link href="/" className="relative w-28 md:w-32 h-5 md:h-6" prefetch>
          <Image src="/logo/main-logo.svg" fill alt="MeetRun" priority className="cursor-pointer object-contain" />
        </Link>
      </header>
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  )
}
