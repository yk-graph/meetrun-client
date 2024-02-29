import Image from 'next/image'
import Link from 'next/link'

import { auth } from '@/lib/auth'
import { Navigation } from '@/components/auth'

const Header = async () => {
  const sesstion = await auth()

  return (
    <header className="flex h-16 justify-between items-center px-16 fixed z-50 w-full bg-white">
      <Link href="/">
        <Image src="/logos/main-logo.svg" height={120} width={120} alt="MeetRun" className="cursor-pointer" />
      </Link>

      <nav className="flex items-center gap-x-8">
        <Link className="cursor-pointer" href="/gyms">
          Gyms
        </Link>
        <Link className="cursor-pointer" href="/programs">
          Programs
        </Link>
        <Link className="cursor-pointer" href="/events">
          Events
        </Link>
        <Link className="cursor-pointer" href="/users">
          Users
        </Link>
        <Navigation session={sesstion} />
      </nav>
    </header>
  )
}

export default Header
