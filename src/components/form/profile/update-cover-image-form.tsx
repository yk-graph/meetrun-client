'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { updateCoverImage } from '@/actions/profile'
import { FormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { useEditModal } from '@/stores'
import { ActionsReturnType } from '@/types'
import { CoverImageSchema } from '@/validations'

interface UpdateCoverImageFormProps {
  coverImage: string | null
}

const caverImages = [
  'image-0.jpg',
  'image-1.jpg',
  'image-2.jpg',
  'image-3.jpg',
  'image-4.jpg',
  'image-5.jpg',
  'image-6.jpg',
  'image-7.jpg',
  'image-8.jpg',
  'image-9.jpg',
  'image-10.jpg',
  'image-11.jpg',
]

export const UpdateCoverImageForm = ({ coverImage }: UpdateCoverImageFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useEditModal()

  const form = useForm<z.infer<typeof CoverImageSchema>>({
    resolver: zodResolver(CoverImageSchema),
    defaultValues: {
      coverImage: coverImage || '',
    },
  })

  const onSubmit = (values: z.infer<typeof CoverImageSchema>) => {
    startTransition(() => {
      updateCoverImage(values)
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
          title="カバー画像を変更する"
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
            name="coverImage"
            render={({ field }) => (
              <FormItem className="h-80 md:h-full overflow-y-scroll">
                <FormControl>
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4">
                    {caverImages.map((image, index) => (
                      <div
                        key={index}
                        className="relative overflow-hidden aspect-video rounded-lg"
                        onClick={() => form.setValue('coverImage', image)}
                      >
                        <Image
                          src={`/images/cover/${image}`}
                          alt="cover"
                          fill
                          sizes="100%"
                          className="object-cover rounded-lg hover:scale-110 transition duration-300 ease-in-out cursor-pointer"
                        />
                        <div className="absolute top-1.5 right-1.5 border border-white rounded-full h-4 w-4 flex justify-center items-center cursor-pointer">
                          {form.getValues('coverImage') === image && <div className="bg-white h-3 w-3 rounded-full" />}
                        </div>
                      </div>
                    ))}
                  </div>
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
