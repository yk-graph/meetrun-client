'use client'

import { memo, useTransition } from 'react'
import { FieldValues, Path, PathValue, useFormContext } from 'react-hook-form'
import toast from 'react-hot-toast'

import { uploadGoogleStorage } from '@/actions'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { RESPONSE_MESSAGE } from '@/constants'

interface Props<T extends FieldValues> {
  name: Path<T>
  label: string
  dirName: 'gyms' | 'programs' | 'users' | 'gym-recommends'
  description?: string
}

const UploadImageInputComponent = <T extends FieldValues>({ name, label, dirName, description }: Props<T>) => {
  const { control, setValue } = useFormContext<T>()
  const [isPending, startTransition] = useTransition()

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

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
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input type={'file'} onChange={handleImageUpload} disabled={isPending} />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

UploadImageInputComponent.displayName = 'UploadImageInput'
export const UploadImageInput = memo(UploadImageInputComponent)
