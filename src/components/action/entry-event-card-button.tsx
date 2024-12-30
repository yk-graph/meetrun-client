'use client'

import { useParams, useRouter } from 'next/navigation'
import { useTransition } from 'react'
import toast from 'react-hot-toast'

import { format } from 'date-fns'
import { ja } from 'date-fns/locale'

import { createEntry } from '@/actions'
import { LoginForm } from '@/components/form'
import { EntryModal } from '@/components/modal'
import { HeadingRowWithUnderline } from '@/components/row'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useAuthModal, useConfetti, useEntryModal } from '@/stores'
import { EventResult, PostEntryReturnType } from '@/types'
import { convertDateToJST } from '@/utils'
import { RESPONSE_MESSAGE } from '@/constants'

interface Props {
  userId?: string
  isLogin: boolean
  isEntry: boolean
  event: EventResult
}

export const EntryEventCardButton = ({ userId, isLogin, isEntry, event }: Props) => {
  const router = useRouter()
  const confetti = useConfetti()
  const [isPending, startTransition] = useTransition()
  const { gymId, programId } = useParams()
  const authModal = useAuthModal()
  const entryModal = useEntryModal()

  const handleClickEntry = () => {
    if (!userId) {
      alert('ログインしてください')
      return
    }

    startTransition(() => {
      createEntry(event.id, userId)
        // 1. エントリー処理
        .then((res) => {
          if (!res.success) {
            throw new Error(res.error)
          }
          return res.data
        })
        .then((res: PostEntryReturnType) => {
          // 2. エントリー成功したらプログラム作成者に対してメールを送信
          fetch('/api/send/entry', {
            method: 'POST',
            body: JSON.stringify({
              ...res,
            }),
          })

          router.refresh()
          toast.success('エントリーしました！')
          confetti.onOpen()
        })
        .catch((error) => {
          if (error.message) {
            toast.error(error.message)
          } else {
            toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
          }
          router.refresh()
        })
        .finally(() => {
          entryModal.onClose()
        })
    })
  }

  const handleClickShowDetail = () => {
    router.push(`/gyms/${gymId}/${programId}/${event.calenderCode}`)
    entryModal.onClose()
  }

  const handleClickButton = () => {
    if (!isLogin) {
      alert('ログインしてください')
      authModal.setContent(<LoginForm />)
      authModal.onOpen()
      return
    }

    if (isEntry) {
      router.push(`/gyms/${gymId}/${programId}/${event.calenderCode}`)
      return
    }

    entryModal.setContent(
      <EntryModal
        title="このプログラムに参加しますか？"
        footerContent={
          <div className="flex justify-between w-full">
            <Button size={'sm'} variant={'outline'} onClick={handleClickShowDetail}>
              プログラム詳細
            </Button>
            <Button size={'sm'} onClick={handleClickEntry} disabled={isPending}>
              エントリー
            </Button>
          </div>
        }
      >
        <div className="space-y-4 mt-4">
          <HeadingRowWithUnderline title="日時" content={convertDateToJST(event.startAt!)} />
          <HeadingRowWithUnderline title="参加費" content={event.eventFee} />
          <HeadingRowWithUnderline
            title="エントリー後"
            content={`■エントリーしたプログラムはマイページの「エントリー管理」から確認できます。\n■プログラム詳細ページ内のチャットからプログラム提供者とメッセージが可能になります。`}
          />
          <HeadingRowWithUnderline
            title="キャンセル"
            content={`■前日までキャンセルは可能です。\n■マイページの「エントリー管理」からキャンセルすることができます。`}
          />
        </div>
      </EntryModal>,
    )
    entryModal.onOpen()
  }

  return (
    <button
      className={cn(
        'bg-primary rounded-md p-2 relative duration-300 hover:opacity-90',
        isEntry && 'bg-secondary',
        !!event.entries.length && 'pt-4',
      )}
      onClick={handleClickButton}
    >
      {!!event.entries.length && (
        <div className="absolute inset-x-0 -top-3 w-fit mx-auto p-1 bg-white rounded-sm text-xs font-bold">
          {event.entries.length}名参加
        </div>
      )}
      <p className="text-xs text-white">{format(event.startAt!, 'MM/dd (E)', { locale: ja })}</p>
      <p className="text-xs text-white">{format(event.startAt!, 'HH:mm', { locale: ja })}</p>
      <div className="h-[1px] w-10 bg-slate-100 mx-auto my-1" />
      <p className="text-xs text-white">{isEntry ? 'エントリー中' : event.eventFee}</p>
    </button>
  )
}
