import Link from 'next/link'
import { redirect } from 'next/navigation'

import { getCurrentUser, getEventsByUserId, getGymProgramsByUserId } from '@/actions'
import { PageContainer } from '@/components/container'
import { MainPageContent } from '@/components/template'
import { Button } from '@/components/ui/button'

import { FixedGymProgramsSection } from './_sections/fixed-gym-programs-section'
import { RegularPrivateGymProgramsSection } from './_sections/regular-private-gym-programs-section'
import { RegularPublicGymProgramsSection } from './_sections/regular-public-gym-programs-section'
import { ReguestPrivateGymProgramsSection } from './_sections/request-private-gym-programs-section'
import { RequestPublicGymProgramsSection } from './_sections/request-public-gym-programs-section'
import { SpotPrivateGymProgramsSection } from './_sections/spot-private-gym-programs-section'
import { SpotPublicGymProgramsSection } from './_sections/spot-public-gym-programs-section'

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
      {/* 日程確定プログラム */}
      {type === 'fixed' && fixedGymPrograms && !!fixedGymPrograms.length && (
        <FixedGymProgramsSection programs={fixedGymPrograms} />
      )}

      {/* 公開 | 定期開催 */}
      {type === 'public' && regularPublicGymPrograms && !!regularPublicGymPrograms.length && (
        <RegularPublicGymProgramsSection programs={regularPublicGymPrograms} />
      )}

      {/* 公開 | リクエストプログラム */}
      {type === 'public' && requestPublicGymPrograms && !!requestPublicGymPrograms.length && (
        <RequestPublicGymProgramsSection programs={requestPublicGymPrograms} />
      )}

      {/* 公開 | スポットプログラム */}
      {type === 'public' && spotPublicGymPrograms && !!spotPublicGymPrograms.length && (
        <SpotPublicGymProgramsSection programs={spotPublicGymPrograms} />
      )}

      {/* 非公開 | 定期開催 */}
      {type === 'private' && regularPrivateGymPrograms && !!regularPrivateGymPrograms.length && (
        <RegularPrivateGymProgramsSection programs={regularPrivateGymPrograms} />
      )}

      {/* 非公開 | リクエストプログラム */}
      {type === 'private' && requestPrivateGymPrograms && !!requestPrivateGymPrograms.length && (
        <ReguestPrivateGymProgramsSection programs={requestPrivateGymPrograms} />
      )}

      {/* 非公開 | スポットプログラム */}
      {type === 'private' && spotPrivateGymPrograms && !!spotPrivateGymPrograms.length && (
        <SpotPrivateGymProgramsSection programs={spotPrivateGymPrograms} />
      )}
    </PageContainer>
  )
}
