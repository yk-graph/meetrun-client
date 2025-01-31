'use client'

import { useImage } from '@/hooks'
import Image from 'next/image'
import { memo, use } from 'react'

interface ImagePreviewProps {
  file?: File | null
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
        プレビュー画面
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
export const ImagePreview = memo(ImagePreviewComponent)
