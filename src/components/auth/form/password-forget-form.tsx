'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from '@/components/ui/card'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { MailSchema } from '@/validations'

const PasswordForgetForm = () => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const form = useForm<z.infer<typeof MailSchema>>({
    resolver: zodResolver(MailSchema),
    defaultValues: {
      email: '',
    },
  })

  const onSubmit = (values: z.infer<typeof MailSchema>) => {
    alert('send email')
    // startTransition(() => {
    //   login(values)
    //     .then((data) => {
    //       if (data.error) {
    //         toast.error(data.error)
    //       }
    //       if (data.success) {
    //         toast.success(data.success)
    //         loginModal.onClose()
    //         router.refresh()
    //       }
    //     })
    //     .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
    // })
  }

  return (
    <Card className="rounded shadow-md w-80 md:w-[480px]">
      <CardHeader className="text-2xl text-center font-bold">パスワードリセット</CardHeader>
      <CardDescription className="text-center">登録済みのアドレスを入力してください</CardDescription>
      <CardContent className="mt-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="space-y-4">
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
            </div>
            <Button disabled={isPending} type="submit" className="w-full">
              送信する
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="justify-center">
        <Button variant="link" onClick={() => router.back()}>
          戻る
        </Button>
      </CardFooter>
    </Card>
  )
}

export default PasswordForgetForm
