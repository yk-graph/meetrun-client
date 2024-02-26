'use client'

import { useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { login, register } from '@/actions'
import { RegisterSchema } from '@/validations'

import { CardWrapper } from '@/components/auth'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/ui/password-input'
import { useConfettiStore } from '@/stores'

const RegisterForm = () => {
  const router = useRouter()
  const confetti = useConfettiStore()
  const [isPending, startTransition] = useTransition()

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
        .then((data) => {
          if (data.error) toast.error(data.error)

          if (data.success) {
            login({ email: values.email, password: values.password }).then((result) => {
              if (!result.success) {
                throw Error
              }

              toast.success(data.success)
              confetti.onOpen()
              router.push('/')
            })
          }
        })
        .catch(() => toast.error('処理に失敗しました。時間をおいて再度お試しください。'))
    })
  }

  return (
    <CardWrapper headerLabel="会員登録" footerLabel="ログインはこちら" footerHref="/login">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>名前</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      // disabled={isPending}
                      placeholder="田中 太郎"
                      type="text"
                    />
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
                    <Input
                      {...field}
                      // disabled={isPending}
                      placeholder="tanaka@example.com"
                      type="email"
                    />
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
                    <PasswordInput {...field} disabled={isPending} placeholder="******" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="text-right">
              <Button size="sm" variant="link">
                <Link href="/auth/reset">パスワード再設定</Link>
              </Button>
            </div>
          </div>
          <Button disabled={isPending} type="submit" className="w-full">
            登録する
          </Button>
        </form>
      </Form>
    </CardWrapper>
  )
}

export default RegisterForm
