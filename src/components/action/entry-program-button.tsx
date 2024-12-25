'use client'

import { useParams, useRouter } from 'next/navigation'

import { format } from 'date-fns'
import { ja } from 'date-fns/locale'

import { LoginForm } from '@/components/form'
import { EntryModal } from '@/components/modal'
import { HeadingRowWithUnderline } from '@/components/row'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useAuthModal, useEntryModal } from '@/stores'
import { convertDateToJST } from '@/utils'

interface Props {
  isLogin: boolean
  isEntry: boolean
  calenderCode: string
  startAt: Date
  fee: string
  entries: number
}

export const EntryProgramButton = ({ isLogin, isEntry, calenderCode, startAt, fee, entries }: Props) => {
  const router = useRouter()
  const { gymId, programId } = useParams()
  const authModal = useAuthModal()
  const entryModal = useEntryModal()

  const handleClickShowDetail = () => {
    router.push(`/gyms/${gymId}/${programId}/${calenderCode}`)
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
      router.push(`/gyms/${gymId}/${programId}/${calenderCode}`)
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
            <Button size={'sm'} onClick={() => router.push(`/gyms/${gymId}/${programId}/${calenderCode}`)}>
              エントリー
            </Button>
          </div>
        }
      >
        <div className="space-y-4 mt-4">
          <HeadingRowWithUnderline title="日時" content={convertDateToJST(startAt)} />
          <HeadingRowWithUnderline title="参加費" content={fee} />
          <HeadingRowWithUnderline
            title="エントリー後"
            content={`■エントリーしたプログラムはマイページの「エントリー管理」から確認できます。\n■プログラム詳細ページ内のチャットからプログラム提供者とメッセージが可能になります。`}
          />
          <HeadingRowWithUnderline
            title="キャンセル"
            content={`■前日までキャンセルは可能です。\n■マイページの「エントリー管理」からキャンセルすることができます。`}
          />
        </div>
      </EntryModal>
    )
    entryModal.onOpen()
  }

  return (
    <button
      className={cn(
        'bg-primary rounded-md p-2 relative duration-300 hover:opacity-90',
        isEntry && 'bg-secondary',
        !!entries && 'pt-4'
      )}
      onClick={handleClickButton}
    >
      {!!entries && (
        <div className="absolute inset-x-0 -top-3 w-fit mx-auto p-1 bg-white rounded-sm text-xs font-bold">
          {entries}名参加
        </div>
      )}
      <p className="text-xs text-white">{format(startAt, 'MM/dd (E)', { locale: ja })}</p>
      <p className="text-xs text-white">{format(startAt, 'HH:mm', { locale: ja })}</p>
      <div className="h-[1px] w-10 bg-slate-100 mx-auto my-1" />
      <p className="text-xs text-white">{isEntry ? 'エントリー中' : fee}</p>
    </button>
  )
}
