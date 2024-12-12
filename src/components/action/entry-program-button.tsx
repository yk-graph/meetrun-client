'use client'

import { useParams, useRouter } from 'next/navigation'

import { format } from 'date-fns'
import { ja } from 'date-fns/locale'

import { LoginForm } from '@/components/form'
import { cn } from '@/lib/utils'
import { useAuthModal } from '@/stores'
import { use } from 'react'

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
  const { onOpen, setContent } = useAuthModal()

  console.log('params', gymId, programId)

  const handleClick = () => {
    if (!isLogin) {
      alert('ログインしてください')
      setContent(<LoginForm />)
      onOpen()
      return
    }

    if (isEntry) {
      router.push(`/gyms/${gymId}/${programId}/${calenderCode}`)
      return
    }

    alert('エントリーしました')
  }

  return (
    <button
      className={cn('bg-primary rounded-md p-2 relative', isEntry && 'bg-secondary', !!entries && 'pt-4')}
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
