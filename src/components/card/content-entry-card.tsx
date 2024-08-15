import { Content, ContentDate } from '@prisma/client'

import { ContentEntryButton } from '@/components/action-button'
import { formatJstDate } from '@/utils'

interface ContentEntryCardProps {
  content: Content
  contentDate: ContentDate
  isLogin: boolean
  isCreator: boolean
  isEntry: boolean
  isFirstEntry: boolean
}

export const ContentEntryCard = ({
  content,
  contentDate,
  isLogin,
  isCreator,
  isEntry,
  isFirstEntry,
}: ContentEntryCardProps) => {
  const { date, body } = contentDate
  const displayContentDate = formatJstDate({ date })

  return (
    <div className="relative h-fit flex flex-col items-center gap-y-2 border border-slate-300 rounded-md p-2">
      {isEntry && (
        <div className="absolute inset-x-0 -top-2 w-fit mx-auto px-4 bg-yellow-700 rounded-md text-xs text-white">
          Entry Now !
        </div>
      )}

      <div className="text-center">
        <p className="font-bold">{displayContentDate}</p>
        {body && <p className="font-bold">{body}</p>}
      </div>

      {!isCreator && (
        <ContentEntryButton
          content={content}
          contentDate={contentDate}
          displayContentDate={displayContentDate}
          isLogin={isLogin}
          isEntry={isEntry}
          isFirstEntry={isFirstEntry}
        />
      )}
    </div>
  )
}
