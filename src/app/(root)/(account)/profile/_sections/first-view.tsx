'use client'

import { ChangeEvent } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import toast from 'react-hot-toast'
import type { User } from '@prisma/client'
import { Image as ImageIcon, ImageUp, Pencil } from 'lucide-react'

import { updateAvatar } from '@/actions/profile'
import { Tooltip } from '@/components/common'
import { CoverImageForm, NameForm } from '@/components/profile'
import { useUpload } from '@/hooks'
import { useProfileEditModal } from '@/stores'

interface FirstViewSectionProps {
  user: User
}

const FirstViewSection = ({ user }: FirstViewSectionProps) => {
  const router = useRouter()
  const profileEditModal = useProfileEditModal()
  const { uploadImage } = useUpload()

  const handleEditName = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<NameForm user={user} />)
  }

  const handleEditCoverImage = () => {
    profileEditModal.onOpen()
    profileEditModal.setContent(<CoverImageForm user={user} />)
  }

  const handleChangeImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (!file) {
      toast.error('ファイルが選択されていません')
      return
    }

    try {
      await uploadImage({ file, dirName: 'users' }).then((imageUrl) => {
        updateAvatar(imageUrl)
      })
      toast.success('画像のアップロードに成功しました')
      router.refresh()
    } catch (error) {
      toast.error('画像のアップロードに失敗しました')
    }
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
          <div className="relative w-[200px] h-[200px]">
            <Image
              src={user.avatar || '/images/default-user.png'}
              alt="ユーザー画像"
              fill
              sizes="100%"
              className="rounded-full object-cover"
              priority
            />
          </div>

          <input type="file" id="avatar" name="avatar" accept="image/png, image/jpeg" onChange={handleChangeImage} />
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
