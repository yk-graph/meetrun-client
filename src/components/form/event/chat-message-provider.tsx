'use client'

import { useParams, useRouter } from 'next/navigation'
import { useTransition } from 'react'
import toast from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'

import { postChat, postNoticeEventChat } from '@/actions'
import { Button } from '@/components/ui/button'
import { DialogFooter } from '@/components/ui/dialog'
import { RESPONSE_MESSAGE } from '@/constants'
import { useChatModal } from '@/stores'
import { ChatMessageSchema, ChatMessageSchemaType } from '@/validations'

interface Props {
  userId: string // 現在ログインしているユーザー(チャットを送ろうとしているユーザー)
  eventId: string // チャットで質問を送るイベントID
  children: React.ReactNode
}

export const ChatMessageProvider = ({ userId, eventId, children }: Props) => {
  const [isPending, startTransition] = useTransition()
  const { onClose } = useChatModal()
  const router = useRouter()
  const params = useParams()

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
      // 1. ChatTableにインサートする
      postChat(values)
        .then((postResult) => {
          if (!postResult.success) {
            throw new Error(postResult.error)
          }

          // 2. ChatTableにインサートしたら、NoticeEventChatにもインサートする
          return postNoticeEventChat({
            senderId: userId,
            linkPath: `/gyms/${params.gymId}/${params.programId}/${params.calenderCode}`,
            content: values.content,
          })
        })
        .then((noticeResult) => {
          if (!noticeResult.success) {
            throw new Error(noticeResult.error)
          }

          // 3. メールを送信する
          fetch('/api/send/new-chat', {
            method: 'POST',
            body: JSON.stringify({
              linkPath: `/gyms/${params.gymId}/${params.programId}/${params.calenderCode}`,
              targetEmails: noticeResult.data.targetEmails,
            }),
          })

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
