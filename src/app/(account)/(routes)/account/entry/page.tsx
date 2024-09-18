import { redirect } from 'next/navigation'

import { getGymEntries } from '@/actions/gyms'
import { getProgramEntries } from '@/actions/programs'
import { getCurrentUser } from '@/actions/users'
import { GymEntryCard, ProgramEntryCard } from '@/components/card'
import { HeadingWithSubtitle } from '@/components/common'
import { AccountPageContainer } from '@/components/container'

const EntryPage = async () => {
  const currentUser = await getCurrentUser()

  if (!currentUser) {
    redirect('/')
  }

  const gymEntries = await getGymEntries()
  const programEntries = await getProgramEntries()

  return (
    <AccountPageContainer user={currentUser}>
      <section>
        <HeadingWithSubtitle heading="エントリーしたジム" subTitle="Entry Gym" />
        {!!gymEntries?.length ? (
          <div className="space-y-4">
            {gymEntries.map((entry) => (
              <GymEntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <p className="text-slate-500">エントリーしたジムのプログラムはありません</p>
        )}
      </section>

      <section>
        <HeadingWithSubtitle heading="エントリーしたプログラム" subTitle="Entry Programs" />
        {!!programEntries?.length ? (
          <div className="space-y-4">
            {programEntries.map((entry) => (
              <ProgramEntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <p className="text-slate-500">エントリーしたジムのプログラムはありません</p>
        )}
      </section>
    </AccountPageContainer>
  )
}

export default EntryPage
