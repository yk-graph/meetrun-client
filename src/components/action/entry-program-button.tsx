'use client'

import { useParams, useRouter } from 'next/navigation'

import { format } from 'date-fns'
import { ja } from 'date-fns/locale'

import { LoginForm } from '@/components/form'
import { EntryModal } from '@/components/modal'
import { cn } from '@/lib/utils'
import { useAuthModal, useEntryModal } from '@/stores'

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

  const handleClick = () => {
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
          <button
            className="bg-primary text-white rounded-md p-2 mt-4 w-full"
            onClick={() => router.push(`/gyms/${gymId}/${programId}/${calenderCode}`)}
          >
            参加する
          </button>
        }
      >
        <p className="text-sm text-slate-500">参加費: {fee}</p>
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
      onClick={handleClick}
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
