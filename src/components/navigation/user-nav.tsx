import { GuestNavMenu, MemberNavMenu } from '@/components/navigation'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { FetchUserType } from '@/types'

interface UserNavProps {
  currentUser: FetchUserType | null
}

export const UserNav = ({ currentUser }: UserNavProps) => {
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
