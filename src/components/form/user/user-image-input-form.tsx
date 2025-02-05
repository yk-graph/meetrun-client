'use client'

import { Suspense, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import toast from 'react-hot-toast'

import { uploadGoogleStorage } from '@/actions'
import { ImagePreview, LoadingDot } from '@/components/common'
import { GridContainer } from '@/components/container'
import { ImageInput } from '@/components/input'
import { Button } from '@/components/ui/button'
import { LoadingButton } from '@/components/ui/loading-button'
import { RESPONSE_MESSAGE } from '@/constants'
import { UserSchemaType } from '@/validations'

export const UserImageInputForm = ({ type }: { type: 'create' | 'update' }) => {
  const form = useFormContext<UserSchemaType>()
  const [isUploading, setIsUploading] = useState(false)

  const watchAvatarFile = form.watch('avatarFile')
  const watchAvatarUrl = form.watch('avatarUrl')
  const errorMessage =
    watchAvatarFile &&
    watchAvatarUrl === '/image/common/default-user.png' &&
    '画像を登録する場合はボタンを押して画像を確定してください'

  const handleResetImageFile = () => {
    form.setValue('avatarFile', undefined)
    form.setValue('avatarUrl', '/image/common/default-user.png')
  }

  const handleUploadImage = async () => {
    const file = form.getValues('avatarFile')
    if (!file) return

    setIsUploading(true)
    // 1. GoogleCloudStorageにアップロードする
    await uploadGoogleStorage({ file, dirName: 'users' })
      .then((storageResult) => {
        if (!storageResult.success) {
          toast.error(RESPONSE_MESSAGE.IMAGE_UPLOAD_FAILED)
          return
        }

        // 2. FormProviderの値を更新する
        form.setValue('avatarUrl', storageResult.data, {
          shouldDirty: true,
          shouldValidate: true,
        })
        toast.success(RESPONSE_MESSAGE.IMAGE_UPLOAD_SUCCESS)
      })
      .catch(() => toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR))
      .finally(() => setIsUploading(false))
  }

  return (
    <GridContainer minmax={480} gap={4} align={'start'}>
      <div className="flex flex-col gap-y-4">
        {/* 入力フォーム */}
        <div className="flex items-center gap-x-2">
          <ImageInput name="avatarFile" />
          <Button size={'sm'} variant={'ghost'} type={'reset'} onClick={handleResetImageFile} className="mt-2">
            リセット
          </Button>
        </div>
        {/* 画像アップロードボタン */}
        <div className="space-y-2">
          {errorMessage && <p className="text-xs font-bold text-red-500">{errorMessage}</p>}
          <div className="flex gap-x-4">
            <LoadingButton
              size={'sm'}
              type={'reset'}
              disabled={!form.getValues('avatarFile')}
              loading={isUploading}
              onClick={handleUploadImage}
            >
              この画像を使う
            </LoadingButton>
          </div>
        </div>
      </div>
      {/* プレビュー画面 Tips: Suspenceでラップすることで非同期処理を待つ */}
      <Suspense fallback={<LoadingDot />}>
        <ImagePreview file={form.watch('avatarFile')} defaultImageUrl={form.watch('avatarUrl')} />
      </Suspense>
    </GridContainer>
  )
}
