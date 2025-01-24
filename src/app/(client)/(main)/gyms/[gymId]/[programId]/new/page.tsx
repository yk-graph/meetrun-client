import { Metadata } from 'next'
import { redirect } from 'next/navigation'

import { getCurrentUser, getGymProgram } from '@/actions'
import { Heading } from '@/components/common'
import { PageContainer } from '@/components/container'
import { CreateEventProvider, CreateEventForm } from '@/components/form'
import { MainTopContent } from '@/components/template'

export const metadata: Metadata = {
  title: 'MeetRun | ミートランのイベントの日程登録',
  description: 'MeetRunのイベントの日程登録ページです。2ヶ月後までのスケジュールを登録することができます。',
}

interface Props {
  params: {
    gymId: string
    programId: string
  }
}

export default async function EventCreatePage({ params }: Props) {
  const { gymId, programId } = params

  const currentUser = await getCurrentUser()
  const gymProgram = await getGymProgram(gymId, programId).then((res) => res.data)

  if (!currentUser.success || !currentUser.data) {
    redirect('/')
  }

  if (!gymProgram) {
    redirect('/programs/new')
  }

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <MainTopContent
          coverImage="/image/common/fitness-2.jpg"
          title="日程を登録する"
          headContents={<p className="text-white">2ヶ月後までのスケジュールを登録することができます</p>}
        />
      }
    >
      {/* ジムが選択されている場合はプログラムの必要項目を入力するコンポーネントを表示 */}
      <CreateEventProvider userId={currentUser.data.id} gymId={gymId} programId={programId}>
        <section>
          <Heading
            tag="h2"
            text="スケジュールの登録"
            subText="Create Event Schedule"
            description={
              <div className="text-sm text-slate-500">
                <p className="font-bold">注意事項</p>
                <p>*スケジュールは複数登録することができます</p>
                <p>*同じ日に複数のスケジュールを登録することはできません</p>
              </div>
            }
          />
          <CreateEventForm />
        </section>
      </CreateEventProvider>
    </PageContainer>
  )
}
