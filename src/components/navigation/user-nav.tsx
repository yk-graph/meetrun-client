import { Avatar } from '@/components/common'
import { GuestNavMenu, MemberNavMenu } from '@/components/navigation'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { UserType } from '@/types'

interface Props {
  currentUser?: UserType | null
}

export const UserNav = ({ currentUser }: Props) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        {currentUser ? (
          <div className="relative">
            <Avatar src={currentUser.avatarUrl} alt="ユーザー画像" pointer />
          </div>
        ) : (
          <Avatar src="/image/common/default-user.png" alt="ユーザー画像" pointer />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48" align={'end'}>
        {currentUser ? <MemberNavMenu currentUser={currentUser} /> : <GuestNavMenu />}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
