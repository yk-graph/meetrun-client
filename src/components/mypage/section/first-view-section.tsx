'use client'

import Image from 'next/image'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'
import { FaThreads } from 'react-icons/fa6'

import { MypageTab } from '@/components/mypage'
import { SafeUser } from '@/types'

interface FirstViewSectionProps {
  user: SafeUser
}

const FirstViewSection = ({ user }: FirstViewSectionProps) => {
  return (
    <section className="absolute top-0 left-0 h-40 md:h-80 w-full">
      <div className="absolute z-10 h-full w-full bg-black/25" />
      <Image src={`/images/cover/${user.coverImage}`} alt="cover-image" fill sizes="100%" className="object-cover" />
      <div className="absolute z-20 -bottom-[50px] md:-bottom-[100px] left-4 md:left-40 flex items-start gap-4 md:gap-[60px]">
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
        </div>

        {/* ユーザー情報 */}
        <div className="flex flex-col items-start w-48 md:w-auto">
          {/* 名前・アドレス・SNS */}
          <div className="flex flex-col justify-start md:justify-end h-[100px] pb-2">
            <div className="flex items-center">
              <h2 className="text-white text-xl md:text-2xl font-bold tracking-widest">{user.name}</h2>
            </div>
            <div className="flex items-center">
              <p className="text-white text-xs md:text-base">{user.email}</p>
            </div>

            <div className="hidden md:block h-[1px] w-40 bg-white my-1.5" />

            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <FaTwitter size={20} color={user.twitter ? '#fff' : '#cbd5e1'} className="hover:opacity-80" />
              <FaFacebook size={20} color={user.facebook ? '#fff' : '#cbd5e1'} className="hover:opacity-80" />
              <FaInstagram size={20} color={user.instagram ? '#fff' : '#cbd5e1'} className="hover:opacity-80" />
              <FaThreads size={20} color={user.threads ? '#fff' : '#cbd5e1'} className="hover:opacity-80" />
            </div>
          </div>
        </div>
      </div>

      {/* タブ */}
      <div className="absolute z-30 top-60 md:top-96 md:left-[400px] w-full">
        <MypageTab />
      </div>
    </section>
  )
}

export default FirstViewSection
