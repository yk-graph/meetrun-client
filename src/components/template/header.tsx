'use client'

import { User } from '@prisma/client'
import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'

import { UserNav } from '@/components/navigation'
import { SWITCH_OFFSET_HEIGHT } from '@/constants'
import { useOffsetTop } from '@/hooks'
import { cn } from '@/lib/utils'

interface Props {
  currentUser: User | null
}

export const Header = ({ currentUser }: Props) => {
  const headerRef = useRef(null)
  const { pageOffsetTop } = useOffsetTop(headerRef)

  return (
    <header
      className={cn(
        'l-container h-14 w-full fixed flex justify-between items-center',
        SWITCH_OFFSET_HEIGHT < pageOffsetTop && 'bg-white shadow-md'
      )}
      ref={headerRef}
    >
      {/* Logo */}
      <Link href="/" className="relative w-28 md:w-32 h-5 md:h-6">
        <Image
          src={SWITCH_OFFSET_HEIGHT < pageOffsetTop ? '/logo/main-logo.svg' : '/logo/main-logo-white.svg'}
          fill
          alt="MeetRun"
          priority
          className="cursor-pointer object-contain"
        />
      </Link>

      {/* Navigation */}
      <UserNav currentUser={currentUser} />
    </header>
  )
}
