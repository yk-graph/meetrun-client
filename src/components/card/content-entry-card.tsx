import { Content, ContentDate } from '@prisma/client'

import { ContentCancelButton, ContentEntryButton } from '@/components/action-button'
import { formatJstDate } from '@/utils'

interface ContentEntryCardProps {
  content: Content
  contentDate: ContentDate
  isLogin: boolean
  isCreator: boolean
  isEntry: boolean
  isFreeTrialAtFirstTime: boolean
}

export const ContentEntryCard = ({
  content,
  contentDate,
  isLogin,
  isCreator,
  isEntry,
  isFreeTrialAtFirstTime,
}: ContentEntryCardProps) => {
  const { date, body } = contentDate

  return (
    <div className="relative h-fit flex flex-col items-center gap-y-2 border border-slate-300 rounded-md p-2">
      {isEntry && (
        <div className="absolute inset-x-0 -top-2 w-fit mx-auto px-4 bg-yellow-700 rounded-md text-xs text-white">
          Entry Now !
        </div>
      )}

      <div className="text-center">
        <p className="font-bold">{formatJstDate({ date })}</p>
        {body && <p className="font-bold">{body}</p>}
      </div>

      {!isCreator &&
        (isEntry ? (
          <ContentCancelButton contentId={content.id} contentDateId={contentDate.id} />
        ) : (
          <ContentEntryButton
            content={content}
            contentDate={contentDate}
            isLogin={isLogin}
            isFreeTrialAtFirstTime={isFreeTrialAtFirstTime}
          />
        ))}
    </div>
  )
}
