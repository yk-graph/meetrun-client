'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { updateGender } from '@/actions/profile'
import { JOBS } from '@/constants'
import { useProfileEditModal } from '@/stores'
import type { SafeUser } from '@/types/safe-user'
import { JobSchema } from '@/validations'

import { FormWrapper } from '@/components/profile'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'

interface GenderFormProps {
  user: SafeUser
}

const GenderForm = ({ user }: GenderFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const profileEditModal = useProfileEditModal()

  const form = useForm<z.infer<typeof JobSchema>>({
    resolver: zodResolver(JobSchema),
    defaultValues: {
      jobs: user.jobs?.map((job) => job.jobId.toString()) || [],
    },
  })

  const onSubmit = (values: z.infer<typeof JobSchema>) => {
    console.log(values)
    // startTransition(() => {
    //   updateGender(values)
    //     .then((data) => {
    //       if (data.error) {
    //         toast.error(data.error)
    //       }
    //       if (data.success) {
    //         toast.success(data.success)
    //         profileEditModal.onClose()
    //         router.refresh()
    //       }
    //     })
    //     .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
    // })
  }

  return (
    <FormWrapper headerLabel="職業を変更する">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="jobs"
            render={() => (
              <FormItem className="flex flex-wrap">
                {JOBS.map((item) => (
                  <FormField
                    key={item.value}
                    control={form.control}
                    name="jobs"
                    render={({ field }) => {
                      return (
                        <FormItem key={item.value} className="flex items-center w-1/2 space-x-4 space-y-0 mb-4">
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item.value.toString())}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, item.value.toString()])
                                  : field.onChange(field.value?.filter((value) => value !== item.value.toString()))
                              }}
                            />
                          </FormControl>
                          <FormLabel className="text-lg">{item.label}</FormLabel>
                        </FormItem>
                      )
                    }}
                  />
                ))}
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

export default GenderForm
