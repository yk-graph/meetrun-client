import { redirect } from 'next/navigation'

import { getCurrentUser, getEntriesByUserId } from '@/actions'
import { GridContainer, PageContainer } from '@/components/container'
import { AccountTopContent } from '@/components/template'
import { ProgramIndexCard } from '@/components/card'
import { Heading } from '@/components/common'

export default async function AccountEntryPage() {
  const currentUser = await getCurrentUser().then((res) => res.data)

  if (!currentUser) {
    redirect('/')
  }

  const entries = await getEntriesByUserId(currentUser.id).then((res) => res.data)

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <AccountTopContent
          coverImage={'/image/common/entry-image.jpg'}
          title="エントリー中のプログラム"
          subText={`現在エントリーしているプログラムの一覧です。`}
        />
      }
    >
      {entries && (
        <section>
          <Heading
            tag="h2"
            text="エントリー中のプログラム"
            subText="Entry Program"
            description={<p className="text-sm text-slate-500">参加日が過ぎたプログラムは表示されません</p>}
          />
          <GridContainer minmax={360} gap={4}>
            {entries.map(({ event, event: { gymProgram } }) => (
              <ProgramIndexCard
                key={event.id}
                program={gymProgram.program}
                href={`/gyms/${gymProgram.gym.id}/${gymProgram.program.id}`}
                displayGymName={gymProgram.gym.name}
              />
            ))}
          </GridContainer>
        </section>
      )}
    </PageContainer>
  )
}
