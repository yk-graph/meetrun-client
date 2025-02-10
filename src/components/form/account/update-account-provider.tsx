'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { updateUser } from '@/actions'
import { LoadingButton } from '@/components/ui/loading-button'
import { RESPONSE_MESSAGE } from '@/constants'
import { type UserResponse } from '@/types'
import { UserSchema, type UserSchemaType } from '@/validations'

type Props = {
  user: UserResponse
  children: React.ReactNode
}

export const UpdateAccountProvider = ({ user, children }: Props) => {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<UserSchemaType>({
    resolver: zodResolver(UserSchema),
    defaultValues: {
      id: user.id,
      email: user.email,
      name: user.name,
      tel: user.tel,
      role: user.role,
      avatarFile: undefined,
      avatarUrl: user.avatarUrl,
      currentAvatarUrl: user.avatarUrl,
      coverImage: user.coverImage,
      gender: user.gender,
      age: user.age,
      job: user.job,
      profile: user.profile,
      message: user.message,
      company: user.company,
      position: user.position,
      travel: user.travel ? user.travel.replaceAll(',', '') : undefined,
      sport: user.sport ? user.sport.replaceAll(',', '') : undefined,
      requireMatching: user.requireMatching,
      stories: user.stories.map((story) => ({
        title: story.title,
        content: story.content,
      })),
      activeAreaCityCodes: user.activeAreas.map((area) => area.cityCode.toString()),
    },
    mode: 'onChange',
  })

  const onSubmit = (values: UserSchemaType) => {
    startTransition(() => {
      // serverAction にはFileオブジェクトが渡せないためavatarFileは削除する
      const { avatarFile, ...updateValues } = values

      updateUser(updateValues)
        .then((result) => {
          if (!result.success) {
            toast.error(result.error)
            return
          }

          router.push('/account/mypage')
          toast.success(RESPONSE_MESSAGE.USER_UPDATE_SUCCESS)
        })
        .catch(() => {
          toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
        })
    })
  }

  return (
    <FormProvider {...form}>
      <form id="update-user" onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-y-8">
        <div className="flex flex-col">{children}</div>

        <div className="flex items-center justify-center">
          <LoadingButton
            form="update-user"
            size={'sm'}
            type={'submit'}
            disabled={!form.formState.isValid}
            loading={isPending}
          >
            アカウント情報を更新する
          </LoadingButton>
        </div>
      </form>
    </FormProvider>
  )
}
