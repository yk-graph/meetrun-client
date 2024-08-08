'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { login, register } from '@/actions/auth'
import { RegisterSchema } from '@/validations'

import { SubmitField, VerticalFormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/ui/password-input'
import { useConfetti, useRegisterModal } from '@/stores'
import { ActionsReturnType } from '@/types'

export const RegisterForm = () => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const confetti = useConfetti()
  const { onClose } = useRegisterModal()

  const form = useForm<z.infer<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  })

  const onSubmit = (values: z.infer<typeof RegisterSchema>) => {
    startTransition(() => {
      register(values)
        .then((res: ActionsReturnType) => {
          if (res.success) {
            login({ email: values.email, password: values.password }).then((result: ActionsReturnType) => {
              if (!result.success) {
                toast.error(result.message)
                return
              }

              toast.success(res.message)
              onClose()
              confetti.onOpen()
              router.refresh()
            })
          } else {
            toast.error(res.message)
          }
        })
        .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <VerticalFormContainer>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>名前</FormLabel>
                <FormControl>
                  <Input {...field} disabled={isPending} placeholder="田中 太郎" type="text" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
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
          <SubmitField>
            <Button disabled={isPending} type="submit" className="w-full">
              登録する
            </Button>
          </SubmitField>
        </VerticalFormContainer>
      </form>
    </Form>
  )
}
