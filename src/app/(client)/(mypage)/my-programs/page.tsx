import Link from 'next/link'
import { redirect } from 'next/navigation'

import { getCurrentUser, getRegularGymProgramsByUserId } from '@/actions'
import { RegularProgramEllipsisButton } from '@/components/action'
import { MyProgramCard } from '@/components/card'
import { Heading } from '@/components/common'
import { PageContainer } from '@/components/container'
import { MainPageContent } from '@/components/template'
import { Button } from '@/components/ui/button'
import { WEEKDAY } from '@/constants'

export default async function MyProgramPage({
  searchParams,
}: {
  searchParams: { type: 'fixed' | 'public' | 'private' }
}) {
  const { type } = searchParams

  const currentUser = await getCurrentUser()

  if (!currentUser.success || !currentUser.user) {
    redirect('/')
  }

  const regularGymPrograms = await getRegularGymProgramsByUserId(currentUser.user.id)

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <MainPageContent
          coverImage="/image/common/fitness-2.jpg"
          title="プログラム管理"
          headContents={
            <p className="text-white whitespace-pre-wrap text-center">
              {type === 'fixed' && 'プログラムのステータスを選択'}
              {type === 'public' && '公開中のプログラムの一覧となります'}
              {type === 'private' &&
                '非公開のプログラムの一覧となります\nプレビュー画面で内容を確認・編集・公開をすることができます'}
            </p>
          }
          bottomContents={
            <div className="flex flex-col items-center gap-y-2">
              <p className="text-sm text-white">プログラムのステータスを選択</p>
              <div className="flex gap-x-2">
                <Button size={'sm'} variant={type === 'fixed' ? 'outline' : 'transparent'}>
                  <Link href="/my-programs?type=fixed">日程確定済み</Link>
                </Button>
                <Button size={'sm'} variant={type === 'public' ? 'outline' : 'transparent'}>
                  <Link href="/my-programs?type=public">公開中</Link>
                </Button>
                <Button size={'sm'} variant={type === 'private' ? 'outline' : 'transparent'}>
                  <Link href="/my-programs?type=private">非公開</Link>
                </Button>
              </div>
            </div>
          }
        />
      }
    >
      {type === 'fixed' && (
        <section id="fixed">
          <Heading tag="h2" text="日程が確定しているプログラム" />
        </section>
      )}

      {type === 'public' && (
        <section id="public">
          <Heading tag="h2" text="公開中のプログラム" />
        </section>
      )}

      {type === 'private' && (
        <section id="private">
          <Heading tag="h2" text="定期開催プログラム" subText="Regular Program" />
          <div className="space-y-4">
            {regularGymPrograms.success &&
              regularGymPrograms.data.map(({ gym, program }) => (
                <MyProgramCard
                  key={program.id}
                  imageUrl={program.imageUrl}
                  imageAlt={program.title}
                  title={program.title}
                  gymName={gym.name}
                  schedule={`${program.schedules
                    .map(({ weekday }) => WEEKDAY[weekday as keyof typeof WEEKDAY])
                    .join(',')} ${program.schedules[0].startHour}:${program.schedules[0].startMinute}~`}
                  actionContent={<RegularProgramEllipsisButton programId={program.id} />}
                />
              ))}
          </div>
        </section>
      )}
    </PageContainer>
  )
}
