'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { activate, login, createUser } from '@/actions'
import { Button } from '@/components/ui/button'
import { RESPONSE_MESSAGE } from '@/constants'
import { useConfetti } from '@/stores'
import { ActivateUserSchema, ActivateUserSchemaType } from '@/validations'

import { ActiveFormInput } from './active-form-input'
interface Props {
  userId: string
  email: string
  token: string
}

export const ActivateForm = ({ userId, email, token }: Props) => {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const confetti = useConfetti()

  const form = useForm<ActivateUserSchemaType>({
    resolver: zodResolver(ActivateUserSchema),
    defaultValues: {
      email,
      name: '',
      password: '',
      confirmPassword: '',
      gender: undefined,
      age: undefined,
      job: undefined,
      activeAreaCityCodes: [],
      requireMatching: true,
    },
  })

  // 1.アクティベート化 2.ユーザーの基本情報の更新 3.ログイン 4.トップページへリダイレクト を実行する
  const onSubmit = (values: ActivateUserSchemaType) => {
    startTransition(() => {
      // 1. アクティベート化
      activate(userId, token)
        .then((activateResult) => {
          if (!activateResult.success) {
            toast.error(RESPONSE_MESSAGE.ACTIVATE_FAILED)
            throw new Error('Activate failed')
          }

          return createUser(userId, values)
        })
        // 2. ユーザーの基本情報の登録
        .then((createUserResult) => {
          if (!createUserResult.success || !createUserResult.data) {
            toast.error(createUserResult.error || RESPONSE_MESSAGE.USER_UPDATE_FAILED)
            throw new Error('Update failed')
          }

          return login({ email, password: values.password })
        })
        // 3. ログイン
        .then((loginResult) => {
          if (!loginResult.success) {
            toast.error(loginResult.error || RESPONSE_MESSAGE.LOGIN_FAILED)
            throw new Error('Login failed')
          }

          router.refresh()
          toast.success('ユーザーの登録に成功しました！MeetRunをお楽しみください！')
          confetti.onOpen()
        })
        .catch((error) => {
          if (
            error.message !== 'Activate failed' &&
            error.message !== 'Login failed' &&
            error.message !== 'Update failed'
          ) {
            toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
            router.push('/')
          }
        })
        .finally(() => {
          form.reset()
        })
    })
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <ActiveFormInput />
        <Button type={'submit'} disabled={isPending}>
          登録
        </Button>
      </form>
    </FormProvider>
  )
}
