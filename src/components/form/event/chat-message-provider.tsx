'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import toast from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'

import { postChat } from '@/actions'
import { Button } from '@/components/ui/button'
import { DialogFooter } from '@/components/ui/dialog'
import { RESPONSE_MESSAGE } from '@/constants'
import { useChatModal } from '@/stores'
import { ChatMessageSchema, ChatMessageSchemaType } from '@/validations'

interface Props {
  userId: string
  eventId: string
  children: React.ReactNode
}

export const ChatMessageProvider = ({ userId, eventId, children }: Props) => {
  const [isPending, startTransition] = useTransition()
  const { onClose } = useChatModal()
  const router = useRouter()

  const form = useForm({
    resolver: zodResolver(ChatMessageSchema),
    defaultValues: {
      userId,
      eventId,
      content: '',
    },
    mode: 'onChange',
  })

  const onSubmit = (values: ChatMessageSchemaType) => {
    startTransition(() => {
      postChat(values)
        .then((result) => {
          if (!result.success) {
            toast.error(result.error)
            throw new Error(result.error)
          }

          router.refresh()
          toast.success(RESPONSE_MESSAGE.CHAT_CREATE_SUCCESS)
        })
        .catch((error) => {
          if (!error.message) {
            toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
          }

          router.refresh()
        })
        .finally(() => {
          form.reset()
          onClose()
        })
    })
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        {children}
        <DialogFooter className="px-4">
          <Button size={'sm'} disabled={isPending}>
            投稿する
          </Button>
        </DialogFooter>
      </form>
    </FormProvider>
  )
}
