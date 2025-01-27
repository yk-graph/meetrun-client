'use client'

import Image from 'next/image'
import { memo, Suspense, use } from 'react'
import { FieldValues, Path, useFormContext, useWatch } from 'react-hook-form'

import { LoadingDot } from '@/components/common'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useImage } from '@/hooks'

interface Props<T extends FieldValues> {
  name: Path<T>
  label: string
  description?: string
}

// Tips: 画像プレビューを表示するコンポーネント内でPromiseを使うため、Suspenseを使って非同期処理を待つ方法
const ImagePreviewComponent = ({ file }: { file: File | undefined }) => {
  const { generateImagePreviewUrl } = useImage()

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
        <Image
          src={imageUrl}
          alt="プログラム画像"
          fill
          sizes="100%"
          priority={true}
          className="absolute object-cover"
        />
      )}
    </div>
  )
}

ImagePreviewComponent.displayName = 'ImagePreview'
const ImagePreview = memo(ImagePreviewComponent)

const ImageInputComponent = <T extends FieldValues>({ name, label, description }: Props<T>) => {
  const { control } = useFormContext<T>()

  const watchedValue = useWatch({
    control,
    name,
  })

  return (
    <>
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

      {/* プレビュー画面 */}
      <Suspense fallback={<LoadingDot />}>
        <ImagePreview file={watchedValue} />
      </Suspense>
    </>
  )
}

ImageInputComponent.displayName = 'ImageInput'
export const ImageInput = memo(ImageInputComponent)
