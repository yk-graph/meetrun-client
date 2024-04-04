'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { PostStatus as PrismaPostStatus } from '@prisma/client'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { updatePostStatus } from '@/actions/post'
import { usePostModal } from '@/stores'
import { PostStatusSchema } from '@/validations'

import { FormWrapper } from '@/components/mypage'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { PostStatus } from '@/enums'

const POST_STATUS_ITEMS = ['OPEN', 'DONE', 'CANCEL']

interface PostStatusFormProps {
  postId: string
  status: PrismaPostStatus
}

const PostStatusForm = ({ postId, status }: PostStatusFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const postModal = usePostModal()

  const form = useForm<z.infer<typeof PostStatusSchema>>({
    resolver: zodResolver(PostStatusSchema),
    defaultValues: {
      postId,
      status,
    },
  })

  const onSubmit = (values: z.infer<typeof PostStatusSchema>) => {
    startTransition(() => {
      updatePostStatus(values)
        .then((data) => {
          if (data.error) {
            toast.error(data.error)
          }
          if (data.success) {
            toast.success(data.success)
            postModal.onClose()
            router.refresh()
          }
        })
        .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
    })
  }

  return (
    <FormWrapper headerLabel="ステータスを変更しますか？">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value.toString()}
                    className="grid grid-cols-3 gap-4"
                  >
                    {POST_STATUS_ITEMS.map((item) => (
                      <FormItem key={item} className="flex items-center space-x-4">
                        <FormControl>
                          <RadioGroupItem value={item} />
                        </FormControl>
                        <FormLabel className="text-lg">{PostStatus[item as PrismaPostStatus]}</FormLabel>
                      </FormItem>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex gap-x-4">
            <Button disabled={isPending} variant="outline" className="w-full" onClick={postModal.onClose}>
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

export default PostStatusForm
