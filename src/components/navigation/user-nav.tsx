import { User } from '@prisma/client'

import { Avatar } from '@/components/image'
import { GuestNavMenu, MemberNavMenu } from '@/components/navigation'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

interface Props {
  currentUser?: User | null
  noticeCount: number | null
}

export const UserNav = async ({ currentUser, noticeCount }: Props) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        {currentUser ? (
          <div className="relative">
            {currentUser.avatarUrl ? (
              <Avatar src={currentUser.avatarUrl} alt="ユーザー画像" pointer />
            ) : (
              <Avatar src="/image/common/default-user.png" alt="ユーザー画像" pointer />
            )}
            {noticeCount && <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500" />}
          </div>
        ) : (
          <Avatar src="/image/common/default-user.png" alt="ユーザー画像" pointer />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48" align={'end'}>
        {currentUser ? <MemberNavMenu currentUser={currentUser} noticeCount={noticeCount} /> : <GuestNavMenu />}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
