import { ProgramDate, Program } from '@prisma/client'

import { ProgramCancelButton, ProgramEntryButton } from '@/components/action-button'
import { formatJstDate } from '@/utils'

interface ProgramEntryCardProps {
  program: Program
  programDate: ProgramDate
  isLogin: boolean
  isCreator: boolean
  isEntry: boolean
}

export const ProgramEntryCard = ({ program, programDate, isLogin, isCreator, isEntry }: ProgramEntryCardProps) => {
  return (
    <div className="relative h-fit flex flex-col items-center gap-y-2 border border-slate-300 rounded-md p-2">
      {isEntry && (
        <div className="absolute inset-x-0 -top-2 w-fit mx-auto px-4 bg-yellow-700 rounded-md text-xs text-white">
          Entry Now !
        </div>
      )}

      <div className="text-center">
        <p className="font-bold">{formatJstDate({ date: programDate.startDate })}</p>
      </div>

      {!isCreator &&
        (isEntry ? (
          <ProgramCancelButton programId={program.id} programDateId={programDate.id} />
        ) : (
          <ProgramEntryButton program={program} programDate={programDate} isLogin={isLogin} />
        ))}
    </div>
  )
}
