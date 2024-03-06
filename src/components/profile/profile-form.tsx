'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { updateProfile } from '@/actions/profile'
import { useProfileEditModal } from '@/stores'
import type { SafeUser } from '@/types/safe-user'
import { ProfileSchema } from '@/validations'

import { FormWrapper } from '@/components/profile'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Textarea } from '@/components/ui/textarea'

interface ProfileFormProps {
  user: SafeUser
}

const ProfileForm = ({ user }: ProfileFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const profileEditModal = useProfileEditModal()

  const form = useForm<z.infer<typeof ProfileSchema>>({
    resolver: zodResolver(ProfileSchema),
    defaultValues: {
      profile: user.profile?.toString() || '',
    },
  })

  const onSubmit = (values: z.infer<typeof ProfileSchema>) => {
    startTransition(() => {
      updateProfile(values)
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
    <FormWrapper headerLabel="プロフィールを変更する">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="profile"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea placeholder="Tell us a little bit about yourself" className="resize-none" {...field} />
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

export default ProfileForm
