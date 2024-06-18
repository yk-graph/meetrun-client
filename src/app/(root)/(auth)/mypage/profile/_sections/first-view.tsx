'use client'

import Image from 'next/image'
import type { User } from '@prisma/client'
import { Image as ImageIcon, ImageUp, Pencil } from 'lucide-react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'
import { FaThreads } from 'react-icons/fa6'

import { Tooltip } from '@/components/common'
import {
  AvatarForm,
  CoverImageForm,
  FacebookForm,
  InstagramForm,
  MypageTab,
  NameForm,
  ThreadsForm,
  TwitterForm,
} from '@/components/mypage'
import { useProfileEditModal } from '@/stores'

interface FirstViewSectionProps {
  user: User
}

const FirstViewSection = ({ user }: FirstViewSectionProps) => {
  const profileEditModal = useProfileEditModal()

  const handleEditName = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<NameForm user={user} />)
  }

  const handleEditAvatarImage = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<AvatarForm user={user} />)
  }

  const handleEditCoverImage = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<CoverImageForm user={user} />)
  }

  const handleEditTwitter = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<TwitterForm user={user} />)
  }

  const handleEditFacebook = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<FacebookForm user={user} />)
  }

  const handleEditInstagram = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<InstagramForm user={user} />)
  }

  const handleEditThreads = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<ThreadsForm user={user} />)
  }

  return (
    <section className="absolute top-0 left-0 h-40 md:h-80 w-full">
      <div className="absolute z-10 h-full w-full bg-black/25" />
      <Image src={`/images/cover/${user.coverImage}`} alt="cover-image" fill sizes="100%" className="object-cover" />
      <div className="absolute z-20 -bottom-[50px] md:-bottom-[100px] left-4 md:left-40 flex items-start gap-4 md:gap-10">
        {/* アバター */}
        <div className="flex items-end">
          <div className="relative w-[100px] md:w-[200px] h-[100px] md:h-[200px]">
            <Image
              src={user.avatar || '/images/common/default-user.png'}
              alt="ユーザー画像"
              fill
              sizes="100%"
              className="rounded-full object-cover"
              priority
            />
          </div>
          <ImageUp
            height={20}
            width={20}
            className="stroke-slate-500 cursor-pointer hover:opacity-80 -mb-2 md:mb-0 -ml-2 md:ml-0"
            onClick={handleEditAvatarImage}
          />
        </div>

        {/* ユーザー情報 */}
        <div className="flex flex-col items-start">
          {/* 名前・アドレス・SNS */}
          <div className="flex flex-col justify-start md:justify-end h-[100px] pb-2">
            <div className="flex items-center">
              <h2 className="text-white text-xl md:text-2xl font-bold tracking-widest">{user.name}</h2>
              <Pencil
                height={16}
                width={16}
                className="stroke-white cursor-pointer hover:opacity-80 ml-8"
                onClick={handleEditName}
              />
            </div>
            <div className="flex items-center">
              <p className="text-white no-underline pointer-events-none text-xs md:text-base">{user.email}</p>
              <Tooltip
                className="hidden md:block"
                message="メールアドレスを変更する場合はお問い合わせフォームから運営へご連絡ください"
              />
            </div>

            <div className="hidden md:block h-[1px] w-40 bg-white my-1.5" />

            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <FaTwitter
                size={20}
                color={user.twitter ? '#fff' : '#cbd5e1'}
                className="cursor-pointer hover:opacity-80"
                onClick={handleEditTwitter}
              />
              <FaFacebook
                size={20}
                color={user.facebook ? '#fff' : '#cbd5e1'}
                className="cursor-pointer hover:opacity-80"
                onClick={handleEditFacebook}
              />
              <FaInstagram
                size={20}
                color={user.instagram ? '#fff' : '#cbd5e1'}
                className="cursor-pointer hover:opacity-80"
                onClick={handleEditInstagram}
              />
              <FaThreads
                size={20}
                color={user.threads ? '#fff' : '#cbd5e1'}
                className="cursor-pointer hover:opacity-80"
                onClick={handleEditThreads}
              />
            </div>
          </div>
        </div>
      </div>

      {/* タブ */}
      <div className="absolute z-30 top-60 md:top-96 md:left-[400px] w-full">
        <MypageTab />
      </div>

      {/* カバー画像変更ボタン */}
      <ImageIcon
        height={20}
        width={20}
        className="absolute z-20 top-4 md:top-auto md:bottom-2 right-4 md:right-40 stroke-white cursor-pointer hover:opacity-80"
        onClick={handleEditCoverImage}
      />
    </section>
  )
}

export default FirstViewSection
