'use client'

import { Suspense, useMemo, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import toast from 'react-hot-toast'

import { uploadGoogleStorage } from '@/actions'
import { ImagePreview, LoadingDot } from '@/components/common'
import { GridContainer } from '@/components/container'
import { ImageInput } from '@/components/input'
import { Button } from '@/components/ui/button'
import { LoadingButton } from '@/components/ui/loading-button'
import { RESPONSE_MESSAGE } from '@/constants'
import { GymSchemaType } from '@/validations'

export const GymImageInputForm = ({ type }: { type: 'create' | 'update' }) => {
  const form = useFormContext<GymSchemaType>()
  const [isUploading, setIsUploading] = useState(false)

  console.log(form.watch())
  const watchImageFile = form.watch('imageFile')
  const watchImageUrl = form.watch('imageUrl')
  const errorMessage = useMemo(() => {
    if (type === 'create' && !watchImageUrl) {
      return '画像を登録する場合はボタンを押して画像を確定してください'
    } else if (type === 'update' && watchImageFile) {
      return '画像を更新する場合はボタンを押して画像を確定してください'
    }
  }, [type, watchImageFile, watchImageUrl])

  const handleResetImageFile = () => {
    form.setValue('imageFile', undefined)
  }

  const handleUploadImage = async () => {
    const file = form.getValues('imageFile')
    if (!file) return

    setIsUploading(true)
    // 1. GoogleCloudStorageにアップロードする
    await uploadGoogleStorage({ file, dirName: 'gyms' })
      .then((storageResult) => {
        if (!storageResult.success) {
          toast.error(RESPONSE_MESSAGE.IMAGE_UPLOAD_FAILED)
          return
        }

        // 2. FormProviderの値を更新する
        form.setValue('imageUrl', storageResult.data, {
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
          <ImageInput name="imageFile" />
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
              disabled={!form.getValues('imageFile')}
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
        <ImagePreview file={form.watch('imageFile')} defaultImageUrl={form.getValues('currentImageUrl')} />
      </Suspense>
    </GridContainer>
  )
}
