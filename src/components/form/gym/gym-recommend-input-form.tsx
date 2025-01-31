'use client'

import { Suspense, useMemo, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import toast from 'react-hot-toast'

import { uploadGoogleStorage } from '@/actions'
import { ImagePreview, LoadingDot } from '@/components/common'
import { GridContainer } from '@/components/container'
import { ImageInput, TextareaInput, TextInput } from '@/components/input'
import { Button } from '@/components/ui/button'
import { LoadingButton } from '@/components/ui/loading-button'
import { RESPONSE_MESSAGE } from '@/constants'
import { GymRecommendSchemaType, GymSchemaType } from '@/validations'
import { Badge } from '@/components/ui/badge'

interface Props {
  recommend: GymRecommendSchemaType
  count: number
  type: 'create' | 'update'
  handleRemove: (count: number) => void
}

export const GymRecommendInputForm = ({ recommend, count, type, handleRemove }: Props) => {
  const form = useFormContext<GymSchemaType>()
  const [isUploading, setIsUploading] = useState(false)

  const watchImageFile = form.watch(`recommends.${count}.imageFile`)
  const watchImageUrl = form.watch(`recommends.${count}.imageUrl`)
  const watchCurrentImageUrl = form.watch(`recommends.${count}.currentImageUrl`)

  const errorMessage = useMemo(() => {
    if (type === 'create' && !watchImageUrl) {
      return '画像を登録する場合はボタンを押して画像を確定してください'
    } else if (type === 'update' && watchImageFile && !watchImageUrl) {
      return '画像を更新する場合はボタンを押して画像を確定してください'
    }
  }, [type, watchImageFile, watchImageUrl])

  const handleResetImageFile = () => {
    form.setValue(`recommends.${count}.imageFile`, undefined)
  }

  const handleUploadImage = async () => {
    const file = form.getValues(`recommends.${count}.imageFile`)
    if (!file) return

    setIsUploading(true)
    // 1. GoogleCloudStorageにアップロードする
    await uploadGoogleStorage({ file, dirName: 'gym-recommends' })
      .then((storageResult) => {
        if (!storageResult.success) {
          toast.error(RESPONSE_MESSAGE.IMAGE_UPLOAD_FAILED)
          return
        }

        // 2. FormProviderの値を更新する
        form.setValue(`recommends.${count}.imageUrl`, storageResult.data, {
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
        {/* 画像ファイル入力 */}
        <div className="flex items-center gap-x-2">
          <ImageInput name={`recommends.${count}.imageFile`} />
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
              disabled={!watchImageFile}
              loading={isUploading}
              onClick={handleUploadImage}
            >
              この画像を使う
            </LoadingButton>
          </div>
        </div>
        {/* 入力フォーム */}
        <TextInput name={`recommends.${count}.title`} placeholder="タイトル" />
        <TextareaInput name={`recommends.${count}.body`} placeholder="説明" rows={2} />
        <div className="flex justify-center">
          <Badge onClick={() => handleRemove(count)} className="cursor-pointer">
            削除
          </Badge>
        </div>
      </div>
      {/* プレビュー画面 Tips: Suspenceでラップすることで非同期処理を待つ */}
      <Suspense fallback={<LoadingDot />}>
        <ImagePreview file={watchImageFile} defaultImageUrl={watchCurrentImageUrl} />
      </Suspense>
    </GridContainer>
  )
}
