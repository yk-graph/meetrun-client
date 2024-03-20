'use client'

import { ChangeEvent, useRef, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { toast } from 'react-hot-toast'
import { ImageOff } from 'lucide-react'

import { updateAvatar } from '@/actions/profile'
import { useProfileEditModal } from '@/stores'
import type { Profile } from '@/types/profile'
import { useImagePreview, useUpload } from '@/hooks'

import { FormWrapper } from '@/components/profile'
import { Button } from '@/components/ui/button'

interface AvatarFormProps {
  user: Profile
}

const AvatarForm = ({ user }: AvatarFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const inputRef = useRef<HTMLInputElement | null>(null) // [Tips] inputタグを非表示にする + 別の要素からクリックイベントを発火させる時のテクニック
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState<string | null>(user.avatar || null)
  const [avatarFile, setAvatarFile] = useState<File | null | undefined>(undefined) // fileが存在する:Fileデータを登録 | fileがnull:nullをDBに登録 | fileがundefined:初期値のままのため更新させない

  const profileEditModal = useProfileEditModal()
  const { getPreviewUrl } = useImagePreview()
  const { uploadImage } = useUpload()

  const onSubmit = () => {
    startTransition(() => {
      if (avatarFile === undefined) {
        return
      }

      if (avatarFile === null) {
        updateAvatar(null)
        toast.success('画像のアップロードに成功しました')
        router.refresh()
        profileEditModal.onClose()
        return
      }

      uploadImage({ file: avatarFile, dirName: 'users' })
        .then((imageUrl) => {
          updateAvatar(imageUrl)
          toast.success('画像のアップロードに成功しました')
          router.refresh()
        })
        .catch(() => toast.error('画像のアップロードに失敗しました'))
        .finally(() => profileEditModal.onClose())
    })
  }

  const handleChangeFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (!file) {
      toast.error('ファイルが選択されていません')
      return
    }

    // プレビュー用の画像を表示する処理
    const previewUrl = await getPreviewUrl({ file })
    setAvatarPreviewUrl(previewUrl)

    // 送信するFileデータをセットする処理
    setAvatarFile(file)
  }

  const handleClickFileUpload = () => {
    if (!inputRef.current) {
      return
    }

    inputRef.current.click() // [Tips] ボタンのクリックをinputタグに伝達するテクニック
  }

  // リセットの場合は初期値のままでデータの更新は行わない -> 更新ボタンは非活性
  const handleClickResetFile = () => {
    if (user.avatar === avatarPreviewUrl) {
      return
    }

    setAvatarPreviewUrl(user.avatar)
    setAvatarFile(undefined)
  }

  const handleClickRemoveFile = () => {
    setAvatarPreviewUrl(null)
    setAvatarFile(null)
  }

  return (
    <FormWrapper headerLabel="アバター画像を変更する">
      <div className="flex gap-x-4">
        {/* [Tips] 別の要素をfileのinputタグとして扱えるようにするテクニック */}
        <input hidden ref={inputRef} type="file" accept="image/*" onChange={handleChangeFile} />
        <Button disabled={isPending} variant="outline" className="w-full" onClick={handleClickFileUpload}>
          画像を選択
        </Button>
        <Button disabled={isPending} variant="secondary" className="w-full" onClick={handleClickResetFile}>
          リセット
        </Button>
      </div>

      <div className="relative w-[200px] h-[200px] m-auto">
        <Image
          src={avatarPreviewUrl || '/images/common/default-user.png'}
          alt="ユーザー画像"
          fill
          sizes="100%"
          className="rounded-full object-cover"
        />
        <ImageOff
          className="absolute bottom-0 -right-6 stroke-slate-500 cursor-pointer hover:opacity-80"
          onClick={handleClickRemoveFile}
        />
      </div>

      <div className="flex gap-x-4">
        <Button disabled={isPending} variant="outline" className="w-full" onClick={profileEditModal.onClose}>
          キャンセル
        </Button>
        <Button
          disabled={avatarFile === undefined || isPending}
          variant="default"
          className="w-full"
          onClick={onSubmit}
        >
          更新
        </Button>
      </div>
    </FormWrapper>
  )
}

export default AvatarForm
