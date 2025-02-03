import Image from 'next/image'
import Link from 'next/link'

import { Logout, OpenModalLogin } from '@/components/action'
import { UserType } from '@/types'

interface Props {
  currentUser: UserType | null
}

export const Header = ({ currentUser }: Props) => {
  return (
    <header className="l-container h-14 w-full fixed flex justify-between items-center z-20">
      {/* Logo */}
      <Link href="/" className="relative w-28 md:w-32 h-5 md:h-6" prefetch>
        <Image src="/logo/main-logo-white.svg" fill alt="MeetRun" priority className="cursor-pointer object-contain" />
      </Link>
      {/* Navigation */}
      {currentUser ? <Logout /> : <OpenModalLogin />}
    </header>
  )
}
