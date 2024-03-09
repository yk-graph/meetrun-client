'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { updatePassword } from '@/actions/profile'
import { useProfileEditModal } from '@/stores'
import type { Profile } from '@/types/profile'
import { PasswordUpdateSchema } from '@/validations'

import { FormWrapper } from '@/components/profile'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { PasswordInput } from '@/components/ui/password-input'

interface PasswordFormProps {
  user: Profile
}

const PasswordForm = ({ user }: PasswordFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const profileEditModal = useProfileEditModal()

  const form = useForm<z.infer<typeof PasswordUpdateSchema>>({
    resolver: zodResolver(PasswordUpdateSchema),
    defaultValues: {
      currentPassword: '',
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmit = (values: z.infer<typeof PasswordUpdateSchema>) => {
    startTransition(() => {
      updatePassword(values)
        .then((data) => {
          if (data.error) {
            toast.error(data.error)
          }
          if (data.success) {
            toast.success(data.success)
            profileEditModal.onClose()
            router.refresh()
          }
        })
        .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
    })
  }

  return (
    <FormWrapper headerLabel="パスワードを変更する">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="currentPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>現在のパスワード</FormLabel>
                <FormControl>
                  <PasswordInput {...field} disabled={isPending} />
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
                <FormLabel>新しいパスワード</FormLabel>
                <FormControl>
                  <PasswordInput {...field} disabled={isPending} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>新しいパスワード*確認用</FormLabel>
                <FormControl>
                  <PasswordInput {...field} disabled={isPending} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex gap-x-4">
            <Button disabled={isPending} variant="outline" className="w-full" onClick={profileEditModal.onClose}>
              キャンセル
            </Button>
            <Button disabled={isPending} variant="default" className="w-full" type="submit">
              更新
            </Button>
          </div>
        </form>
      </Form>
    </FormWrapper>
  )
}

export default PasswordForm
