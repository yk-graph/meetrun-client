'use client'

import { ProgramType } from '@prisma/client'

import { PROGRAM_TYPE } from '@/constants'
import { cn } from '@/lib/utils'

interface Props {
  type: ProgramType
  selectedType?: ProgramType
  onSelect: (type: ProgramType) => void
}

export const ProgramTypeCard = ({ type, selectedType, onSelect }: Props) => {
  return (
    <div
      className={cn(
        'h-full w-full flex items-center gap-4 border border-slate-300 rounded-lg p-4 cursor-pointer hover:bg-slate-50 duration-150',
        type === selectedType && 'border-slate-700 bg-slate-100'
      )}
      onClick={() => onSelect(type)}
    >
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
    </div>
  )
}
