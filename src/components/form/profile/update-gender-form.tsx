'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { updateGender } from '@/actions/profile'
import { RadioButton } from '@/components/common'
import { FormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { RadioGroup } from '@/components/ui/radio-group'
import { useEditModal } from '@/stores'
import { ActionsReturnType } from '@/types'
import { EnumToValue } from '@/utils'
import { GenderSchema } from '@/validations'

interface UpdateGenderFormProps {
  gender?: string
}

export const UpdateGenderForm = ({ gender }: UpdateGenderFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useEditModal()

  const form = useForm<z.infer<typeof GenderSchema>>({
    resolver: zodResolver(GenderSchema),
    defaultValues: {
      gender,
    },
  })

  const onSubmit = (values: z.infer<typeof GenderSchema>) => {
    startTransition(() => {
      updateGender(values)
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
          title="性別を変更する"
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
            name="gender"
            render={({ field }) => (
              <FormItem>
                <FormLabel>該当するものを選択してください</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex gap-4 flex-wrap"
                  >
                    {EnumToValue('gender').map((value, index) => (
                      <RadioButton key={index} value={value} />
                    ))}
                  </RadioGroup>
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
