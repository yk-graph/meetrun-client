import { format } from 'date-fns'
import { ja } from 'date-fns/locale'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { getCurrentUser, getEventsByUserId, getGymProgramsByUserId } from '@/actions'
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

  const gymPrograms = await getGymProgramsByUserId(currentUser.user.id)
  const events = await getEventsByUserId(currentUser.user.id)

  // 非公開,定期開催プログラム | Eventテーブルにレコードは存在しない
  const regularPrivateGymPrograms = gymPrograms.data?.filter(
    ({ program }) => program.type === 'REGULAR' && !program.isPublished
  )

  // 公開,定期開催プログラム | Eventテーブルにレコードは存在しない
  const regularPublicGymPrograms = gymPrograms.data?.filter(
    ({ program }) => program.type === 'REGULAR' && program.isPublished
  )

  // 非公開,リクエストプログラム | Eventテーブルにレコードは存在しない
  const requestPrivateGymPrograms = gymPrograms.data?.filter(
    ({ program }) => program.type === 'REQUEST' && !program.isPublished
  )

  // 公開,リクエストプログラム | Eventテーブルにレコードは存在しない
  const requestPublicGymPrograms = gymPrograms.data?.filter(
    ({ program }) => program.type === 'REQUEST' && program.isPublished
  )

  // 非公開,スポットプログラム | Eventテーブルにレコードは存在する
  const spotPrivateGymPrograms = events.success
    ? events.data.filter(({ gymProgram: { program } }) => program.type === 'SPOT' && !program.isPublished)
    : null

  // 公開,スポットプログラム | Eventテーブルにレコードは存在する
  const spotPublicGymPrograms = events.success
    ? events.data.filter(({ gymProgram: { program } }) => program.type === 'SPOT' && program.isPublished)
    : null

  // Eventテーブルで催行が確定しているイベント | 表示場は催行が確定しているプログラムと表記
  const fixedGymPrograms = events.success ? events.data.filter(({ isFixed }) => isFixed) : null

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

      {/* 非公開 | 定期開催 */}
      {type === 'private' && regularPrivateGymPrograms && !!regularPrivateGymPrograms.length && (
        <section id="regular">
          <Heading tag="h2" text="定期開催プログラム" subText="Regular Program" />
          <div className="space-y-4">
            {regularPrivateGymPrograms.map(({ gym, program }) => (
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

      {/* 非公開 | リクエストプログラム */}
      {type === 'private' && requestPrivateGymPrograms && !!requestPrivateGymPrograms.length && (
        <section id="request">
          <Heading tag="h2" text="リクエストプログラム" subText="Request Program" />
          <div className="space-y-4">
            {requestPrivateGymPrograms.map(({ gym, program }) => (
              <MyProgramCard
                key={program.id}
                imageUrl={program.imageUrl}
                imageAlt={program.title}
                title={program.title}
                gymName={gym.name}
                schedule="公開するとプログラム受付中として表示"
              />
            ))}
          </div>
        </section>
      )}

      {/* 非公開 | スポットプログラム */}
      {type === 'private' && spotPrivateGymPrograms && !!spotPrivateGymPrograms.length && (
        <section id="spot">
          <Heading tag="h2" text="スポットプログラム" subText="Spot Program" />
          <div className="space-y-4">
            {spotPrivateGymPrograms.map(({ gymProgram, startAt }) => (
              <MyProgramCard
                key={gymProgram.program.id}
                imageUrl={gymProgram.program.imageUrl}
                imageAlt={gymProgram.program.title}
                title={gymProgram.program.title}
                gymName={gymProgram.gym.name}
                schedule={format(startAt, 'MM/dd HH:mm (E)', { locale: ja })}
                actionContent={<RegularProgramEllipsisButton programId={gymProgram.program.id} />}
              />
            ))}
          </div>
        </section>
      )}
    </PageContainer>
  )
}
