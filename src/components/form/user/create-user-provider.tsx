'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { createUser } from '@/actions'
import { LoadingButton } from '@/components/ui/loading-button'
import { RESPONSE_MESSAGE } from '@/constants'
import { UserSchema, type UserSchemaType } from '@/validations'

export const CreateUserProvider = ({ children }: { children: React.ReactNode }) => {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<UserSchemaType>({
    resolver: zodResolver(UserSchema),
    defaultValues: {
      id: '',
      email: '',
      name: '',
      tel: '',
      role: 'USER',
      avatarFile: undefined,
      avatarUrl: '/image/common/default-user.png',
      coverImage: 'image-0.jpg',
      gender: 'UNSPECIFIED',
      age: 'UNSPECIFIED',
      job: 'UNSPECIFIED',
      profile: '',
      message: '',
      company: '',
      position: '',
      travel: '',
      sport: '',
      requireMatching: true,
      stories: [],
      activeAreaCityCodes: [],
    },
    mode: 'onChange',
  })

  const onSubmit = (values: UserSchemaType) => {
    startTransition(() => {
      // serverAction にはFileオブジェクトが渡せないためavatarFileは削除する
      const { avatarFile, ...updateValues } = values

      createUser(updateValues)
        .then((result) => {
          if (!result.success) {
            toast.error(result.error)
            return
          }

          router.push('/admin/users')
          toast.success(RESPONSE_MESSAGE.USER_CREATE_SUCCESS)
        })
        .catch(() => {
          toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
        })
    })
  }

  return (
    <FormProvider {...form}>
      <form id="create-user" onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-y-8">
        <div className="flex flex-col">{children}</div>

        <div className="flex items-center justify-center">
          <LoadingButton
            form="create-user"
            size={'sm'}
            type={'submit'}
            disabled={!form.formState.isValid}
            loading={isPending}
          >
            ユーザーを作成する
          </LoadingButton>
        </div>
      </form>
    </FormProvider>
  )
}
