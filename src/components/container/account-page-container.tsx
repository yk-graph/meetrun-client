import { User } from '@prisma/client'
import Image from 'next/image'
import { ReactNode } from 'react'

import { Tooltip } from '@/components/common'
import {
  FacebookIcon,
  ImageUpIcon,
  InstagramIcon,
  PencilIcon,
  ThreadsIcon,
  TwitterIcon,
} from '@/components/action-button'
import { Avatar, AvatarImage } from '@/components/ui/avatar'

import { Info } from 'lucide-react'

interface AccountPageContainerProps {
  user: User
  children: ReactNode
}

export const AccountPageContainer = ({ user, children }: AccountPageContainerProps) => {
  return (
    <div className="flex flex-col gap-y-10 pb-10">
      {/* FirstView */}
      <div className="h-60 md:h-80 w-full relative">
        {/* カバーイメージ画像 */}
        <Image
          src={user.coverImage || '/images/cover/image-0.jpg'}
          alt=""
          layout="fill"
          objectFit="cover"
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-black/50" />
        <ImageUpIcon className="absolute right-4 md:right-10 bottom-4" />

        {/* コンテンツ */}
        <div className="absolute z-10 left-4 md:left-0 bottom-4 md:inset-x-0 h-20 md:h-32 md:w-[640px] md:mx-auto flex items-end gap-x-10 md:gap-x-20">
          {/* ユーザーアバター画像 */}
          <div className="relative">
            <Avatar className="h-20 md:h-32 w-20 md:w-32">
              <AvatarImage src={user.avatarUrl || '/images/common/default-user.png'} alt="avatar" />
            </Avatar>
            <ImageUpIcon className="absolute -right-4 top-0" />
          </div>

          {/* ユーザー情報 */}
          <div className="flex flex-col gap-y-1 text-white">
            <div className="flex items-center gap-x-4">
              <p className="text-xl md:text-2xl font-bold">{user.name}</p>
              <PencilIcon />
            </div>
            <div className="flex items-center gap-x-4">
              <p className="text-sm">{user.email}</p>
              <Tooltip message="メールアドレスを変更する場合はお問い合わせフォームから運営へご連絡ください">
                <Info size={16} className="stroke-slate-700" />
              </Tooltip>
            </div>
            <div className="h-[1px] w-20 bg-white my-1" />
            <div className="flex items-center gap-x-4">
              <TwitterIcon />
              <FacebookIcon />
              <InstagramIcon />
              <ThreadsIcon />
            </div>
          </div>
        </div>
      </div>

      {/* Contents */}
      <main className="flex flex-col gap-y-10 px-4 md:px-0 md:mx-auto md:w-[640px]">{children}</main>
    </div>
  )
}
