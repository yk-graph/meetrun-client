'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ChangeEvent, useRef, useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'

import { uploadGoogleStorage } from '@/actions/image'
import { updateAvatarUrl } from '@/actions/profile'
import { FormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { useEditModal } from '@/stores'
import { ActionsReturnType } from '@/types'
import { generateImagePreviewUrl } from '@/utils'

interface UpdateAvatarFormProps {
  avatarUrl: string | null
}

export const UpdateAvatarForm = ({ avatarUrl }: UpdateAvatarFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useEditModal()

  const inputRef = useRef<HTMLInputElement | null>(null) // [Tips] inputタグを非表示にする + 別の要素からクリックイベントを発火させる時のテクニック
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState<string | null>(null)
  const [avatarFile, setAvatarFile] = useState<File | null | undefined>(undefined) // fileが存在する:Fileデータを登録 | fileがnull:nullをDBに登録 | fileがundefined:初期値のままのため更新させない

  const form = useForm()

  const onSubmit = () => {
    if (typeof avatarFile === 'undefined') {
      toast.success('既存の画像を使用します')
      return
    }

    if (avatarFile === null) {
      startTransition(() => {
        updateAvatarUrl(null)
          .then((res: ActionsReturnType) => {
            if (res.success) {
              toast.success(res.message)
              onClose()
              router.refresh()
            } else {
              toast.error(res.message)
            }
          })
          .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
      })
      return
    }

    startTransition(() => {
      uploadGoogleStorage({ file: avatarFile, dirName: 'users' }).then((res: ActionsReturnType) => {
        if (!res.success || !res.result) {
          toast.error(res.message)
          return
        }

        // アバター画像のURLを更新する処理
        updateAvatarUrl(res.result)
          .then((res: ActionsReturnType) => {
            if (res.success) {
              toast.success(res.message)
              onClose()
              router.refresh()
            } else {
              toast.error(res.message)
            }
          })
          .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
      })
    })
  }

  const handleChangeFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (!file) {
      toast.error('ファイルが選択されていません')
      return
    }

    // プレビュー用の画像文字列を取得する処理
    const previewUrl = await generateImagePreviewUrl({ file })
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

  const handleClickResetFile = () => {
    setAvatarPreviewUrl(null)
    setAvatarFile(null)
  }

  const handleClickDefaultFile = () => {
    setAvatarPreviewUrl(avatarUrl)
    setAvatarFile(undefined)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormContainer
          title="アバター画像を変更する"
          footer={
            <div className="flex gap-4">
              <Button variant={'secondary'} type={'reset'} onClick={onClose}>
                キャンセル
              </Button>
              <Button disabled={form.formState.disabled || isPending} type="submit">
                変更する
              </Button>
            </div>
          }
        >
          <FormField
            control={form.control}
            name="avatarUrl"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="flex items-center gap-x-4">
                    {/* [Tips] 別の要素をfileのinputタグとして扱えるようにするテクニック */}
                    <input hidden ref={inputRef} type="file" accept="image/*" onChange={handleChangeFile} />
                    <Button
                      disabled={isPending}
                      variant={'outline'}
                      type={'reset'}
                      className="w-full"
                      onClick={handleClickFileUpload}
                    >
                      画像を選択
                    </Button>
                    <Button disabled={isPending} variant={'secondary'} type={'reset'} onClick={handleClickResetFile}>
                      リセット
                    </Button>
                    <Button disabled={isPending} variant={'secondary'} type={'reset'} onClick={handleClickDefaultFile}>
                      初期値
                    </Button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex gap-4">
            <div className="w-1/2 space-y-2">
              <h3 className="text-sm font-bold">現在の画像</h3>
              <div className="relative overflow-hidden aspect-video rounded-lg">
                <Image
                  src={avatarUrl || '/images/common/default-user.png'}
                  alt="avatar"
                  fill
                  sizes="100%"
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
            <div className="w-1/2 space-y-2">
              <h3 className="text-sm font-bold">選択中の画像</h3>
              <div className="relative overflow-hidden aspect-video rounded-lg">
                <Image
                  src={avatarPreviewUrl || '/images/common/default-user.png'}
                  alt="avatar"
                  fill
                  sizes="100%"
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </FormContainer>
      </form>
    </Form>
  )
}
