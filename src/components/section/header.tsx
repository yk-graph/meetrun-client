import Image from 'next/image'
import Link from 'next/link'

import { auth } from '@/lib/auth'
import { UserNav } from '@/components/navigation'
import { getUserById } from '@/services/user'

const Header = async () => {
  const sesstion = await auth()

  const user = sesstion && (await getUserById(sesstion.user.id))

  return (
    <header className="flex h-16 justify-between items-center px-4 md:px-16 fixed z-50 w-full bg-white">
      <Link href="/">
        <Image src="/logos/main-logo.svg" width={160} height={28} alt="MeetRun" className="cursor-pointer h-7 w-auto" />
      </Link>

      <nav className="flex items-center gap-x-8">
        <Link className="cursor-pointer" href="/programs">
          Programs
        </Link>
        <Link className="cursor-pointer" href="/events">
          Events
        </Link>
        <Link className="cursor-pointer" href="/users">
          Users
        </Link>
        <UserNav user={user} />
      </nav>
    </header>
  )
}

export default Header
