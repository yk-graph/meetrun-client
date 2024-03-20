'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import { UserNav } from '@/components/navigation'
import { useOffsetTop } from '@/hooks'
import { SafeUser } from '@/types/safe-user'
import { cn } from '@/lib/utils'

interface HeaderProps {
  user: SafeUser | null
}

const Header = ({ user }: HeaderProps) => {
  const headerRef = useRef(null)
  const { pageOffsetTop } = useOffsetTop(headerRef)

  const SWITCH_OFFSET = 400

  return (
    <header
      className={cn(
        'flex h-16 justify-between items-center px-4 md:px-16 fixed z-50 w-full',
        pageOffsetTop > SWITCH_OFFSET && 'bg-white'
      )}
      ref={headerRef}
    >
      <Link href="/">
        <Image
          src={pageOffsetTop > SWITCH_OFFSET ? '/logos/main-logo.svg' : '/logos/main-logo-white.svg'}
          width={160}
          height={28}
          alt="MeetRun"
          className="cursor-pointer h-7 w-auto"
        />
      </Link>

      <UserNav user={user} />
    </header>
  )
}

export default Header
