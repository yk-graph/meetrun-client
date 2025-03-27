import Link from 'next/link'

import { MatchStatusButton } from '@/components/action'
import { Avatar } from '@/components/common'
import { AdminPanelContainer } from '@/components/container'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { MatchAdminIndexResponse } from '@/types'
import { convertDateToJST } from '@/utils'

async function fetchMatches(): Promise<MatchAdminIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/matches`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function MatchNewArrivalPanel() {
  const matches = await fetchMatches()

  // プログラムの総数
  const totalMatches = matches.length || 0

  return (
    <AdminPanelContainer title={`総リクエスト数 ${totalMatches}件`}>
      <div className="space-y-2">
        {matches.length > 0 ? (
          matches.map((match) => (
            <div key={match.id} className="flex items-center justify-between gap-x-4 p-2 border-b border-stone-200">
              {/* リクエスト日・送信者・ターゲット */}
              <div className="flex items-center gap-x-4 flex-1 whitespace-nowrap">
                <p className="text-xs text-stone-500">{convertDateToJST(match.createdAt)}</p>

                {match.userId && match.userName && match.userAvatarUrl ? (
                  <TooltipProvider delayDuration={0} skipDelayDuration={0}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Link href={`/users/${match.userId}`} prefetch>
                          <Avatar src={match.userAvatarUrl} alt={match.userName} />
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{match.userName}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                ) : (
                  <p>不明なユーザー</p>
                )}
                <p className="text-xs text-stone-500">→</p>
                {match.targetId && match.targetName && match.targetAvatarUrl ? (
                  <TooltipProvider delayDuration={0} skipDelayDuration={0}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Link href={`/users/${match.targetId}`} prefetch>
                          <Avatar src={match.targetAvatarUrl} alt={match.targetName} />
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{match.targetName}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                ) : (
                  <p>不明なユーザー</p>
                )}
              </div>
              {/* ステータス・アクション */}
              <div className="flex items-center justify-end gap-x-2 w-32">
                <MatchStatusButton matchId={match.id} status={match.status} />
              </div>
            </div>
          ))
        ) : (
          <p className="text-xs text-stone-500">エントリーはまだありませ</p>
        )}
      </div>
    </AdminPanelContainer>
  )
}

export default MatchNewArrivalPanel
