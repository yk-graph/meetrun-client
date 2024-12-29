'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Notice } from '@prisma/client'
import toast from 'react-hot-toast'

import { updateNoticeRead } from '@/actions'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { RESPONSE_MESSAGE } from '@/constants'
import { convertDateToJST } from '@/utils'

interface Props {
  notice: Notice
}

export const NoticeRow = ({ notice }: Props) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const handleChangeSwitch = (id: number) => {
    startTransition(() => {
      updateNoticeRead(id)
        .then((res) => {
          if (!res.success) {
            toast.error(res.error)
          }

          toast.success('更新しました')
        })
        .catch(() => {
          toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
        })
        .finally(() => router.refresh())
    })
  }

  return (
    <div className="flex items-center justify-between gap-x-4 p-2 border-b border-slate-300">
      <div className="flex items-center gap-x-4 flex-1">
        <div className="flex items-center gap-2">
          {!notice.isRead && <Badge variant={'destructive'}>未読</Badge>}
          <p className="text-xs text-slate-500 font-bold">{convertDateToJST(notice.createdAt, 'short')}</p>
        </div>
        <Link href={`/${notice.linkPath!}`} className="flex-1">
          <p className="text-sm font-bold line-clamp-1">{notice.title}</p>
          <p className="text-sm text-slate-500 line-clamp-1">{notice.content}</p>
        </Link>
      </div>
      <Switch checked={notice.isRead} onCheckedChange={() => handleChangeSwitch(notice.id)} />
    </div>
  )
}
