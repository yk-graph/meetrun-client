'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { updateInstagram } from '@/actions/profile'
import { useProfileEditModal } from '@/stores'
import type { Profile } from '@/types/profile'
import { SnsSchema } from '@/validations'

import { FormWrapper } from '@/components/profile'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'

interface InstagramFormProps {
  user: Profile
}

const InstagramForm = ({ user }: InstagramFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const profileEditModal = useProfileEditModal()

  const form = useForm<z.infer<typeof SnsSchema>>({
    resolver: zodResolver(SnsSchema),
    defaultValues: {
      instagram: user.instagram,
    },
  })

  const onSubmit = (values: z.infer<typeof SnsSchema>) => {
    startTransition(() => {
      updateInstagram(values)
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
    <FormWrapper headerLabel="URLを変更する">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="instagram"
            render={({ field }) => (
              <FormItem>
                <FormLabel>instagram URL</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    disabled={isPending}
                    placeholder="https://instagram.com/****"
                    type="text"
                    value={field.value ?? undefined}
                  />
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

export default InstagramForm
