'use client'

import { GridContainer } from '@/components/container'
import { ImageInput, TextareaInput, TextInput } from '@/components/input'
import { Button } from '@/components/ui/button'
import { GymRecommendSchemaType } from '@/validations'

interface Props {
  recommend: GymRecommendSchemaType
  count: number
  handleRemove: (count: number) => void
}

export const RecommendInputForm = ({ recommend, count, handleRemove }: Props) => {
  return (
    <GridContainer minmax={480} gap={4} align={'start'}>
      <ImageInput
        name={`recommends.${count}.imageFile`}
        label="画像を選択"
        defaultImageUrl={recommend.currentCaptureUrl}
      >
        <div className="flex flex-col justify-between gap-y-4 h-full">
          <div className="flex flex-col gap-y-4">
            <TextInput name={`recommends.${count}.title`} label="PRタイトル" placeholder="例 都内随一の広さ" />
            <TextareaInput rows={2} name={`recommends.${count}.body`} label="PR本文" placeholder="例 都内随一の広さ" />
          </div>
          <Button size={'sm'} variant={'ghost'} type={'reset'} onClick={() => handleRemove(count)}>
            項目を削除
          </Button>
        </div>
      </ImageInput>
    </GridContainer>
  )
}
