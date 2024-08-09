'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { login } from '@/actions/auth'
import { LoginSchema } from '@/validations'

import { FormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/ui/password-input'
import { useLoginModal, useRegisterModal } from '@/stores'
import { ActionsReturnType } from '@/types'

export const LoginForm = () => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const loginModal = useLoginModal()
  const registerModal = useRegisterModal()

  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = (values: z.infer<typeof LoginSchema>) => {
    startTransition(() => {
      login(values)
        .then((res: ActionsReturnType) => {
          if (res.success) {
            toast.success(res.message)
            loginModal.onClose()
            router.refresh()
          } else {
            toast.error(res.message)
          }
        })
        .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
    })
  }

  const handleToggle = () => {
    loginModal.onClose()
    registerModal.onOpen()
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormContainer
          title="ログイン"
          footer={
            <div className="w-full text-end space-y-4">
              <Button disabled={isPending} type="submit" className="w-full">
                ログインする
              </Button>
              <button className="text-sm" onClick={handleToggle}>
                メンバー登録はこちら
              </button>
            </div>
          }
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>メールアドレス</FormLabel>
                <FormControl>
                  <Input {...field} disabled={isPending} placeholder="tanaka@example.com" type="email" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>パスワード</FormLabel>
                <FormControl>
                  <PasswordInput {...field} disabled={isPending} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </FormContainer>
      </form>
    </Form>
  )
}
