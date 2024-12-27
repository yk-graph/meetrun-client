import { redirect } from 'next/navigation'

import { getCurrentUser, getEntriesByUserId } from '@/actions'
import { GridContainer, PageContainer } from '@/components/container'
import { AccountTopContent } from '@/components/template'
import { EntryIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface Props {
  searchParams: {
    isHistory: boolean
    isCancel: boolean
  }
}

export default async function AccountEntryPage({ searchParams }: Props) {
  const { isHistory, isCancel } = searchParams
  const isEmpty = Object.entries(searchParams).length === 0
  const nowDate = new Date()

  const currentUser = await getCurrentUser().then((res) => res.data)

  if (!currentUser) {
    redirect('/')
  }

  const allEntries = await getEntriesByUserId(currentUser.id).then((res) => res.data)
  const entries =
    allEntries &&
    (isEmpty
      ? allEntries.filter((entry) => new Date(entry.event.startAt!) >= nowDate && entry.entryStatus === 'ENTRY')
      : isHistory
      ? allEntries.filter((entry) => new Date(entry.event.startAt!) < nowDate)
      : isCancel
      ? allEntries.filter((entry) => entry.entryStatus === 'CANCEL')
      : allEntries)

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <AccountTopContent
          coverImage={'/image/common/entry-image.jpg'}
          title="エントリー中のプログラム"
          subText={
            allEntries ? 'エントリーしているプログラムの一覧です。' : '現在エントリーしているプログラムはありません。'
          }
        />
      }
    >
      {/* タブ */}
      <section className="border-b border-slate-300 sm:-my-10 p-2">
        <div className="flex items-center overflow-x-scroll">
          <Link href="/account/entry">
            <button className={cn('text-sm text-slate-500 w-32 text-left', isEmpty && 'font-bold')}>
              エントリー中
            </button>
          </Link>
          <Link href="/account/entry?isHistory=true">
            <button className={cn('text-sm text-slate-500 w-32 text-left', isHistory && 'font-bold')}>
              過去エントリー
            </button>
          </Link>
          <Link href="/account/entry?isCancel=true">
            <button className={cn('text-sm text-slate-500 w-32 text-left', isCancel && 'font-bold')}>
              キャンセル済み
            </button>
          </Link>
        </div>
      </section>

      {/* エントリー一覧 */}
      <section>
        <Heading
          tag="h2"
          text="エントリー中のプログラム"
          subText="Entry Program"
          description={<p className="text-sm text-slate-500">参加日が過ぎたプログラムは表示されません</p>}
        />
        {entries ? (
          <GridContainer minmax={360} gap={4}>
            {entries.map((entry) => (
              <EntryIndexCard key={entry.id} entry={entry} isEmpty={isEmpty} isCancel={isCancel} />
            ))}
          </GridContainer>
        ) : (
          <p className="text-slate-500 font-bold">該当するプログラムはありません</p>
        )}
      </section>
    </PageContainer>
  )
}
