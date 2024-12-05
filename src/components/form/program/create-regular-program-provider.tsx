'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { createRegularProgram, uploadGoogleStorage } from '@/actions'
import { RESPONSE_MESSAGE } from '@/constants'
import { useConfetti } from '@/stores'
import { RegularProgramSchema, type RegularProgramSchemaType } from '@/validations'

interface Props {
  creatorId: string
  gymId: string
  children: React.ReactNode
}

export const CreateRegularProgramProvider = ({ creatorId, gymId, children }: Props) => {
  const [_, startTransition] = useTransition()
  const confetti = useConfetti()
  const router = useRouter()

  const form = useForm<RegularProgramSchemaType>({
    resolver: zodResolver(RegularProgramSchema),
    defaultValues: {
      creatorId,
      gymId,
      type: 'REGULAR',
      category: undefined,
      title: '',
      description: '',
      message: '',
      imageFile: undefined, // 実際に保存する値は imageUrl カラムにGoogleCloudStorageのURLを保存する
      imageUrl: '', // 画像ファイルのGoogleCloudStorageのURL
      programFee: '',
      weekdays: [],
      startHour: '',
      startMinute: '',
      programNotes: undefined,
      isPublished: false,
    },
    mode: 'onChange',
  })

  const onSubmit = (values: RegularProgramSchemaType) => {
    startTransition(() => {
      // 1. 画像ファイルをGoogleCloudStorageにアップロードする
      uploadGoogleStorage({ file: values.imageFile, dirName: 'programs' })
        .then((storageResult) => {
          if (!storageResult.success) {
            toast.error(RESPONSE_MESSAGE.IMAGE_UPLOAD_FAILED)
            throw new Error('Image upload failed')
          }

          // 2. imageUrlにGoogleCloudStorageのURLをセットする | Tips: serverAction にはFileオブジェクトが渡せないためimageFileは削除する
          const { imageFile, ...updateValues } = values
          updateValues.imageUrl = storageResult.data

          // 3. プログラムを作成する
          return createRegularProgram(updateValues)
        })
        .then((programResult) => {
          if (!programResult.success) {
            toast.error(programResult.error)
            throw new Error('Program create failed')
          }

          router.push('/my-programs?type=private#regular')
          toast.success(RESPONSE_MESSAGE.PROGRAM_CREATE_SUCCESS)
          confetti.onOpen()
        })
        .catch((error) => {
          if (error.message !== 'Image upload failed' && error.message !== 'Program create failed') {
            toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
          }
        })
        .finally(() => {
          router.refresh()
        })
    })
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>{children}</form>
    </FormProvider>
  )
}
