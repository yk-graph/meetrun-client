import { auth } from '@/lib/auth'

import { getUserById } from '@/actions/users'
import { GuestNavMenu, MemberNavMenu } from '@/components/navigation'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export const UserNav = async () => {
  const session = await auth()
  const user = session?.user

  const currentUser = user ? await getUserById(user.id) : null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar>
          {currentUser ? (
            currentUser.avatarUrl ? (
              <AvatarImage src={currentUser.avatarUrl} />
            ) : (
              <AvatarImage src="/images/common/default-user.png" />
            )
          ) : (
            <AvatarImage src="/images/common/default-user.png" />
          )}
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48" align={'end'}>
        {currentUser ? <MemberNavMenu currentUser={currentUser} /> : <GuestNavMenu />}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
