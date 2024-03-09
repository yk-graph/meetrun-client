'use client'

import Image from 'next/image'
import type { User } from '@prisma/client'
import { Image as ImageIcon, ImageUp, Pencil } from 'lucide-react'

import { CoverImageForm, NameForm } from '@/components/profile'
import { useProfileEditModal } from '@/stores'
import { Tooltip } from '@/components/common'

interface FirstViewSectionProps {
  user: User
}

const FirstViewSection = ({ user }: FirstViewSectionProps) => {
  const profileEditModal = useProfileEditModal()

  const handleEditName = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<NameForm user={user} />)
  }

  const handleEditCoverImage = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<CoverImageForm user={user} />)
  }

  return (
    <section className="absolute top-0 left-0 h-80 w-full">
      <div className="absolute z-10 h-full w-full bg-black/25" />
      <Image
        src={`/images/cover/${user.coverImage}`}
        alt="cover-image"
        fill
        sizes="100%"
        className="object-cover"
        priority
      />
      <div className="absolute z-20 -bottom-[100px] left-40 flex items-start gap-10">
        <div className="flex items-end">
          <Image
            src={user.avatar || '/images/default-user.png'}
            alt="ユーザー画像"
            width={200}
            height={200}
            className="rounded-full"
          />
          <ImageUp className="stroke-slate-500 cursor-pointer hover:opacity-80" />
        </div>

        <div className="mt-4">
          <div className="flex items-center">
            <h2 className="text-white text-3xl font-bold tracking-widest">{user.name}</h2>
            <Pencil
              height={20}
              width={20}
              className="stroke-white cursor-pointer hover:opacity-80 ml-8"
              onClick={handleEditName}
            />
          </div>
          <div className="flex items-center">
            <p className="text-white text-xl">{user.email}</p>
            <Tooltip message="メールアドレスを変更する場合はお問い合わせフォームから運営へご連絡ください" />
          </div>
        </div>
      </div>
      <ImageIcon
        className="absolute z-20 bottom-4 right-40 stroke-white cursor-pointer hover:opacity-80"
        onClick={handleEditCoverImage}
      />
    </section>
  )
}

export default FirstViewSection
