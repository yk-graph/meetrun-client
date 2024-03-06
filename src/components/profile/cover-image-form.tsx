'use client'

import { useTransition } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { updateCoverImage } from '@/actions/profile'
import { cn } from '@/lib/utils'
import { useProfileEditModal } from '@/stores'
import type { SafeUser } from '@/types/safe-user'
import { CoverImageSchema } from '@/validations'

import { FormWrapper } from '@/components/profile'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

interface CoverImageFormProps {
  user: SafeUser
}

const COVER_IMAGE_LENGTH = 12

const CoverImageForm = ({ user }: CoverImageFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const profileEditModal = useProfileEditModal()

  const form = useForm<z.infer<typeof CoverImageSchema>>({
    resolver: zodResolver(CoverImageSchema),
    defaultValues: {
      coverImage: user.coverImage || '',
    },
  })

  const onSubmit = (values: z.infer<typeof CoverImageSchema>) => {
    startTransition(() => {
      updateCoverImage(values)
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
    <FormWrapper headerLabel="カバー画像を変更する">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="h-4/5 max-h-[480px] overflow-y-auto py-2">
            <FormField
              control={form.control}
              name="coverImage"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-wrap justify-center gap-4"
                    >
                      {[...Array(COVER_IMAGE_LENGTH)].map((_, index) => (
                        <FormItem
                          key={index}
                          className={cn(
                            'relative w-[120px] md:w-[135px] rounded-md aspect-4/3 overflow-hidden',
                            form.getValues('coverImage') === `image-${index}.jpg`
                              ? 'ring-4 ring-amber-700 ring-offset-4'
                              : ''
                          )}
                        >
                          <FormControl>
                            <RadioGroupItem value={`image-${index}.jpg`} />
                          </FormControl>
                          <FormLabel className="absolute -top-1 left-0 h-full w-full">
                            <Image
                              src={`/images/cover/image-${index}.jpg`}
                              fill
                              sizes="100%"
                              alt="カバー画像"
                              className="cursor-pointer duration-200 hover:scale-110"
                            />
                          </FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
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

export default CoverImageForm
