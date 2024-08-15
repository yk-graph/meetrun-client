import { ContentEntryButton } from '@/components/action-button'
import { CurrentUserType } from '@/types'
import { formatJstDate } from '@/utils'

interface ContentEntryCardProps {
  date: Date
  body: string
  isLogin: boolean
  isCreator: boolean
  isEntry: boolean
}

export const ContentEntryCard = ({ date, body, isLogin, isCreator, isEntry }: ContentEntryCardProps) => {
  return (
    <div className="relative h-fit flex flex-col items-center gap-y-2 border border-slate-300 rounded-md p-2">
      {isEntry && (
        <div className="absolute inset-x-0 -top-2 w-fit mx-auto px-4 bg-yellow-700 rounded-md text-xs text-white">
          Entry Now !
        </div>
      )}

      <div className="text-center">
        <p className="font-bold">{formatJstDate({ date })}</p>
        <p className="font-bold">{body}</p>
      </div>

      {!isCreator && <ContentEntryButton isLogin={isLogin} isEntry={isEntry} />}
    </div>
  )
}
