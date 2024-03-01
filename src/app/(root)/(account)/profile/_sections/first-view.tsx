'use client'

import Image from 'next/image'
import { User } from '@prisma/client'

import { useProfileEditModal } from '@/stores'
import { Image as ImageIcon } from 'lucide-react'

interface FirstViewSectionProps {
  user: User
}

const FirstViewSection = ({ user }: FirstViewSectionProps) => {
  const profileEditModal = useProfileEditModal()

  return (
    <section className="absolute top-0 left-0 h-80 w-full">
      <div className="absolute z-10 h-full w-full bg-black/25" />
      <Image src="/images/user-cover_001.jpg" alt="cover-image" layout="fill" objectFit="cover" />
      <div className="absolute z-20 -bottom-[100px] left-40 flex items-start gap-10">
        <Image
          src={user.avatarUrl || '/images/default-user.png'}
          alt="ユーザー画像"
          width={200}
          height={200}
          className="rounded-full"
        />
        <div className="mt-4">
          <h2 className="text-white text-3xl font-bold tracking-widest">{user.name}</h2>
          <p className="text-white text-xl">{user.email}</p>
        </div>
      </div>
      <ImageIcon
        className="absolute z-20 bottom-4 right-40 stroke-white cursor-pointer hover:opacity-80"
        onClick={() => profileEditModal.onOpen()}
      />
    </section>
  )
}

export default FirstViewSection
