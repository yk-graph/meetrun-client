'use client'

import Image from 'next/image'
import { memo, Suspense, use, useTransition } from 'react'
import { FieldValues, Path, PathValue, useFormContext, useWatch } from 'react-hook-form'
import toast from 'react-hot-toast'

import { uploadGoogleStorage } from '@/actions'
import { LoadingDot } from '@/components/common'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { RESPONSE_MESSAGE } from '@/constants'
import { useImage } from '@/hooks'

interface ImagePreviewProps {
  file: File | undefined
  defaultImageUrl?: string | null
}

// Tips: 画像プレビューを表示するコンポーネント内でPromiseを使うため、Suspenseを使って非同期処理を待つ方法
const ImagePreviewComponent = ({ file, defaultImageUrl }: ImagePreviewProps) => {
  const { generateImagePreviewUrl } = useImage()

  if (!file && defaultImageUrl) {
    return (
      <div className="relative aspect-video bg-slate-50 rounded-md overflow-hidden">
        <Image src={defaultImageUrl} alt="画像" fill sizes="100%" priority={true} className="absolute object-cover" />
      </div>
    )
  }

  if (!file)
    return (
      <div className="w-full aspect-video bg-slate-50 flex justify-center items-center rounded-md text-sm">
        画像が選択されていません
      </div>
    )

  const imageUrl = use(generateImagePreviewUrl({ file }))

  return (
    <div className="relative aspect-video bg-slate-50 rounded-md overflow-hidden">
      {imageUrl && (
        <Image src={imageUrl} alt="画像" fill sizes="100%" priority={true} className="absolute object-cover" />
      )}
    </div>
  )
}

ImagePreviewComponent.displayName = 'ImagePreview'
const ImagePreview = memo(ImagePreviewComponent)

interface ImageInputProps<T extends FieldValues> {
  name: Path<T>
  label: string
  description?: string
  defaultImageUrl?: string | null
  dirName: 'gyms' | 'programs' | 'users' | 'gym-recommends'
  children?: React.ReactNode
}

const ImageInputComponent = <T extends FieldValues>({
  name,
  label,
  description,
  defaultImageUrl,
  dirName,
  children,
}: ImageInputProps<T>) => {
  const { control, setValue } = useFormContext<T>()
  const [isPending, startTransition] = useTransition()

  const watchedValue = useWatch({
    control,
    name,
  })

  const handleImageUpload = (file: File | undefined) => {
    if (!file) {
      toast.error(RESPONSE_MESSAGE.IMAGE_UPLOAD_FAILED)
      return
    }

    startTransition(() => {
      uploadGoogleStorage({ file, dirName })
        .then((storageResult) => {
          if (!storageResult.success) {
            toast.error(RESPONSE_MESSAGE.IMAGE_UPLOAD_FAILED)
            return
          }

          const imageUrl = storageResult.data
          setValue(name, imageUrl as PathValue<T, Path<T>>)
        })
        .catch(() => toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR))
    })
  }

  return (
    <>
      <div className="space-y-4">
        <FormField
          control={control}
          name={name}
          render={({ field: { onChange, value, ...field } }) => (
            <FormItem>
              <FormLabel>{label}</FormLabel>
              <FormControl>
                <Input
                  type="file"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    handleImageUpload(file)
                    onChange(file) // Fileオブジェクトとしてセット
                  }}
                  {...field}
                />
              </FormControl>
              {description && <FormDescription>{description}</FormDescription>}
              <FormMessage />
            </FormItem>
          )}
        />
        {children}
      </div>

      {/* プレビュー画面 */}
      <Suspense fallback={<LoadingDot />}>
        <ImagePreview file={watchedValue} defaultImageUrl={defaultImageUrl} />
      </Suspense>
    </>
  )
}

ImageInputComponent.displayName = 'ImageInput'
export const ImageInput = memo(ImageInputComponent)
