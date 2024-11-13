'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { activate, login, updateBasicUserData } from '@/actions'
import { Button } from '@/components/ui/button'
import { RESPONSE_MESSAGE } from '@/constants'
import { useConfetti } from '@/stores'
import { BasicUserSchema, BasicUserSchemaType } from '@/validations'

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

  const form = useForm<BasicUserSchemaType>({
    resolver: zodResolver(BasicUserSchema),
    defaultValues: {
      email,
      name: '',
      password: '',
      confirmPassword: '',
      gender: undefined,
      age: undefined,
      job: undefined,
    },
  })

  // 1.アクティベート化 2.ユーザーの基本情報の更新 3.ログイン 4.トップページへリダイレクト を実行する
  const onSubmit = (values: BasicUserSchemaType) => {
    startTransition(() => {
      // 1. アクティベート化
      activate(userId, token)
        .then((activateResult) => {
          if (!activateResult.success) {
            toast.error(RESPONSE_MESSAGE.ACTIVATE_FAILED)
            throw new Error('Activate failed')
          }

          return updateBasicUserData(userId, values)
        })
        // 2. ユーザーの基本情報の更新
        .then((updateResult) => {
          if (!updateResult.success || !updateResult.data) {
            toast.error(updateResult.error || RESPONSE_MESSAGE.USER_UPDATE_FAILED)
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
          }
        })
        .finally(() => {
          form.reset()
          router.push('/')
        })
    })
  }

  const { isValid, isDirty, isSubmitting } = form.formState
  const isDisabled = !isValid || !isDirty || isSubmitting || isPending

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <ActiveFormInput />
        <Button type={'submit'} disabled={isDisabled}>
          登録
        </Button>
      </form>
    </FormProvider>
  )
}
