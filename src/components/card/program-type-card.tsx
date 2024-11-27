'use client'

import { ProgramType } from '@prisma/client'
import { useRouter } from 'next/navigation'

import { Button } from '@/components/ui/button'
import { PROGRAM_TYPE } from '@/constants'

interface Props {
  type: ProgramType
}

export const ProgramTypeCard = ({ type }: Props) => {
  const router = useRouter()

  return (
    <div className="h-full w-full flex flex-col sm:flex-row items-start sm:items-center gap-4 border border-slate-300 rounded-lg p-4">
      <div className="w-full sm:w-28 sm:border-r border-slate-300 flex flex-col justify-center items-centertext-sm text-slate-500 font-bold">
        {PROGRAM_TYPE[type]}
      </div>
      <div className="flex-1 space-y-2">
        <p className="text-sm whitespace-pre-wrap">
          {type === 'REGULAR' &&
            `「毎週〇曜日と〇曜日に実施」という形式で週次で開催日程を設定できるプログラム。\n月次で開催日程を設定することがはできませんのでご了承ください。`}
          {type === 'REQUEST' &&
            `日程を決めずプログラムを作成し、エントリーがあった場合にユーザーとメッセージをして日程を設定するプログラム。`}
          {type === 'SPOT' &&
            `開催日程を設定してエントリーを募集するプログラム。\n開催日程は複数作成することができます。`}
        </p>
      </div>
      <Button
        size={'sm'}
        className="w-full sm:w-fit"
        onClick={() => router.push(`${window.location.href}&type=${type}`)}
      >
        選択する
      </Button>
    </div>
  )
}
