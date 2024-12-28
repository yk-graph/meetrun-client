'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { updateUser, uploadGoogleStorage } from '@/actions'
import { UserForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { RESPONSE_MESSAGE } from '@/constants'
import { GetUserResult } from '@/types'
import { UpdateUserSchema, UpdateUserSchemaType } from '@/validations'

interface Props {
  user: GetUserResult
}

export const UserProvider = ({ user }: Props) => {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<UpdateUserSchemaType>({
    resolver: zodResolver(UpdateUserSchema),
    defaultValues: {
      id: user.id,
      email: user.email,
      name: user.name || undefined,
      imageFile: undefined,
      currentAvatarUrl: user.avatarUrl || undefined,
      avatarUrl: user.avatarUrl || '/image/common/default-user.png',
      coverImage: user.coverImage || 'image-0.jpg',
      gender: user.gender || undefined,
      age: user.age || undefined,
      job: user.job || undefined,
      activeAreaCityCodes: user.activeAreas.map((area) => area.cityCode) || [],
      profile: user.profile || undefined,
      company: user.company || undefined,
      position: user.position || undefined,
      requireMatching: user.requireMatching,
    },
  })

  console.log('form', form.getValues())

  // 1.アクティベート化 2.ユーザーの基本情報の更新 3.ログイン 4.トップページへリダイレクト を実行する
  const onSubmit = (values: UpdateUserSchemaType) => {
    startTransition(() => {
      // 1. 画像ファイルが新規で登録されたらGoogleCloudStorageにアップロードする
      if (values.imageFile) {
        uploadGoogleStorage({ file: values.imageFile, dirName: 'users' })
          .then((storageResult) => {
            if (!storageResult.success) {
              toast.error(RESPONSE_MESSAGE.IMAGE_UPLOAD_FAILED)
              throw new Error('Image upload failed')
            }

            // 2. imageUrlにGoogleCloudStorageのURLをセットする | Tips: serverAction にはFileオブジェクトが渡せないためimageFileは削除する
            const { imageFile, ...updateValues } = values
            updateValues.avatarUrl = storageResult.data

            // 3. ユーザー情報を更新する
            return updateUser(updateValues)
          })
          .then((userResult) => {
            if (!userResult.success) {
              toast.error(userResult.error)
              throw new Error('User ureate failed')
            }

            router.push('/account/mypage')
            toast.success(RESPONSE_MESSAGE.USER_UPDATE_SUCCESS)
          })
          .catch((error) => {
            if (error.message !== 'Image upload failed' && error.message !== 'User ureate failed') {
              toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
            }
          })
          .finally(() => router.refresh())
      } else {
        // 画像ファイルが新規で登録されていない場合は、ユーザー情報のみ更新する
        updateUser(values)
          .then((userResult) => {
            if (!userResult.success) {
              toast.error(userResult.error)
              throw new Error('User ureate failed')
            }

            router.push('/account/mypage')
            toast.success(RESPONSE_MESSAGE.USER_UPDATE_SUCCESS)
          })
          .catch((error) => {
            if (error.message !== 'User ureate failed') {
              toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
            }
          })
          .finally(() => router.refresh())
      }
    })
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <UserForm />
        <Button type={'submit'} disabled={isPending}>
          登録
        </Button>
      </form>
    </FormProvider>
  )
}
