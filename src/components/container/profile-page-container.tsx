import { User } from '@prisma/client'
import Image from 'next/image'
import { ReactNode } from 'react'

import {
  FacebookIcon,
  ImageUpIcon,
  InstagramIcon,
  PencilIcon,
  ThreadsIcon,
  TwitterIcon,
} from '@/components/action-button'
import { UpdateAvatarForm, UpdateCoverImageForm, UpdateNameForm, UpdateSnsForm } from '@/components/form'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { NARROW_CONTAINER_WIDTH } from '@/constants'

interface ProfilePageContainerProps {
  user: User
  children: ReactNode
}

export const ProfilePageContainer = ({ user, children }: ProfilePageContainerProps) => {
  return (
    <div className="flex flex-col gap-y-10 pb-10">
      {/* FirstView */}
      <div className="h-60 md:h-80 w-full relative">
        {/* カバーイメージ画像 */}
        <Image
          src={user.coverImage ? `/images/cover/${user.coverImage}` : '/images/cover/image-0.jpg'}
          alt="カバー画像"
          fill
          sizes="100%"
          priority={true}
          className="absolute inset-0 object-cover"
        />
        <div className="absolute inset-0 bg-black/25" />
        <ImageUpIcon
          className="absolute right-4 md:right-10 bottom-4"
          modalContent={<UpdateCoverImageForm coverImage={user.coverImage} />}
        />

        {/* コンテンツ */}
        <div
          className={`absolute z-10 left-4 md:left-0 bottom-4 md:inset-x-0 h-20 md:h-32 md:w-[${NARROW_CONTAINER_WIDTH}px] md:mx-auto flex items-end gap-x-10 md:gap-x-20`}
        >
          {/* ユーザーアバター画像 */}
          <div className="relative">
            <Avatar className="h-20 md:h-32 w-20 md:w-32">
              <AvatarImage src={user.avatarUrl || '/images/common/default-user.png'} alt="avatar" />
            </Avatar>
            <ImageUpIcon
              className="absolute -right-4 top-0"
              modalContent={<UpdateAvatarForm avatarUrl={user.avatarUrl} />}
            />
          </div>

          {/* ユーザー情報 */}
          <div className="flex flex-col gap-y-1 text-white">
            <div className="flex items-center gap-x-4">
              <p className="text-xl md:text-2xl font-bold">{user.name}</p>
              <PencilIcon modalContent={<UpdateNameForm name={user.name} />} />
            </div>
            <div className="h-[1px] w-20 bg-white my-1" />
            <div className="flex items-center gap-x-4">
              <TwitterIcon modalContent={<UpdateSnsForm twitter={user.twitter} />} />
              <FacebookIcon modalContent={<UpdateSnsForm facebook={user.facebook} />} />
              <InstagramIcon modalContent={<UpdateSnsForm instagram={user.instagram} />} />
              <ThreadsIcon modalContent={<UpdateSnsForm threads={user.threads} />} />
            </div>
          </div>
        </div>
      </div>

      {/* Contents */}
      <main className={`flex flex-col gap-y-10 px-4 md:px-0 md:mx-auto md:w-[${NARROW_CONTAINER_WIDTH}px]`}>
        {children}
      </main>
    </div>
  )
}
