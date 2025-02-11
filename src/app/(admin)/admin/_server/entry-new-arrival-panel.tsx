import Link from 'next/link'

import { EntryStatusButton } from '@/components/action'
import { AdminPanelContainer } from '@/components/container'
import { ENTRY_STATUS } from '@/constants'
import { cn } from '@/lib/utils'
import { EntryAdminIndexResponse } from '@/types'
import { convertDateToJST } from '@/utils'

async function fetchEntries(): Promise<EntryAdminIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/entries?take=20`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function EntryNewArrivalPanel() {
  const entries = await fetchEntries()

  // プログラムの総数
  const totalEntries = entries.length || 0

  return (
    <AdminPanelContainer title={`総エントリー数 ${totalEntries}件`}>
      <div className="space-y-2">
        {entries.length > 0 ? (
          entries.map((entry) => (
            <div key={entry.id} className="flex items-center justify-between gap-x-4 p-2 border-b border-stone-200">
              {/* エントリー日・ユーザー名・プログラム名・ジム名 */}
              <div className="flex items-center gap-x-4 flex-1 whitespace-nowrap">
                <p className="text-xs text-stone-500">{convertDateToJST(entry.createdAt)}</p>
                <p className="text-sm font-hPro6">
                  <Link href={`/users/${entry.user.id}`} prefetch>
                    {entry.user.name}
                  </Link>
                </p>
                <p className="max-w-[480px] truncate">
                  <Link href={`/programs/${entry.content.program.id}`} prefetch>
                    {entry.content.program.title}
                  </Link>
                </p>
                <div className="w-40">
                  <Link href={`/gyms/${entry.content.gym.id}`} prefetch>
                    in {entry.content.gym.name}
                  </Link>
                </div>
              </div>
              {/* ステータス・アクション */}
              <div className="flex items-center justify-end gap-x-2 w-32">
                <div
                  className={cn(
                    'flex items-center justify-center py-1 px-2 rounded-full text-xs text-white font-hPro6 whitespace-nowrap',
                    entry.status === 'PENDING' && 'bg-red-700',
                    entry.status === 'IN_PROGRESS' && 'bg-yellow-700',
                    entry.status === 'FIXED' && 'bg-green-900',
                    entry.status === 'COMPLETED' && 'bg-blue-900',
                    entry.status === 'CANCELED' && 'bg-stone-500',
                  )}
                >
                  {ENTRY_STATUS[entry.status]}
                </div>
                <EntryStatusButton entryId={entry.id} status={entry.status} />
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

export default EntryNewArrivalPanel
