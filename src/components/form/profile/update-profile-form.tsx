'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { updateProfile } from '@/actions/profile'
import { FormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Textarea } from '@/components/ui/textarea'
import { useEditModal } from '@/stores'
import { ActionsReturnType } from '@/types'
import { ProfileSchema } from '@/validations'

interface UpdateProfileFormProps {
  profile: string
}

export const UpdateProfileForm = ({ profile }: UpdateProfileFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useEditModal()

  const form = useForm<z.infer<typeof ProfileSchema>>({
    resolver: zodResolver(ProfileSchema),
    defaultValues: {
      profile,
    },
  })

  const onSubmit = (values: z.infer<typeof ProfileSchema>) => {
    startTransition(() => {
      updateProfile(values)
        .then((res: ActionsReturnType) => {
          if (res.success) {
            toast.success(res.message)
            onClose()
            router.refresh()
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
        <FormContainer
          title="名前を変更する"
          footer={
            <div className="flex gap-4">
              <Button variant={'secondary'} type={'reset'} onClick={onClose}>
                キャンセル
              </Button>
              <Button disabled={form.formState.disabled || isPending} type="submit">
                変更する
              </Button>
            </div>
          }
        >
          <FormField
            control={form.control}
            name="profile"
            render={({ field }) => (
              <FormItem>
                <FormLabel>プロフィール</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="400文字以内で自己紹介やプロフィールを記入してください"
                    className="resize-none"
                    {...field}
                  />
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
