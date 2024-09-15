import { redirect } from 'next/navigation'

import { getGymEntries } from '@/actions/gyms'
import { getCurrentUser } from '@/actions/users'
import { AccountEntryCard } from '@/components/card'
import { HeadingWithSubtitle } from '@/components/common'
import { AccountPageContainer } from '@/components/container'

const EntryPage = async () => {
  const currentUser = await getCurrentUser()

  if (!currentUser) {
    redirect('/')
  }

  const gymEntries = await getGymEntries()

  return (
    <AccountPageContainer user={currentUser}>
      <section>
        <HeadingWithSubtitle heading="エントリーしたジムのプログラム" subTitle="Entry Gym's Programs" />
        {!!gymEntries?.length ? (
          <div className="space-y-4">
            {gymEntries.map((entry) => (
              <AccountEntryCard key={entry.id} type="gym" entry={entry} />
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
