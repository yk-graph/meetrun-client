import Image from 'next/image'
import Link from 'next/link'
import { UserNav } from '@/components/navigation'

export const Header = () => {
  return (
    <header className="fixed z-50 h-16 w-full flex justify-between items-center px-4 md:px-10">
      {/* Logo */}
      <Link href="/" className="relative w-28 md:w-32 h-5 md:h-6">
        <Image src="/logos/main-logo-white.svg" fill alt="MeetRun" className="cursor-pointer object-contain" />
      </Link>

      {/* Navigation */}
      <UserNav />
    </header>
  )
}
