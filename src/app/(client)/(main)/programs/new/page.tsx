import { ProgramType } from '@prisma/client'
import { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { getCurrentUser, getGymById, getProgramIds } from '@/actions'
import { Heading } from '@/components/common'
import { PageContainer } from '@/components/container'
import {
  CreateRegularProgramButton,
  CreateRegularProgramForm,
  CreateRegularProgramProvider,
  CreateRequestProgramForm,
  CreateRequestProgramProvider,
  CreateSpotProgramButton,
  CreateSpotProgramForm,
  CreateSpotProgramProvider,
} from '@/components/form'
import {
  MainPageContent,
  ProgramCreateSelectGymSection,
  ProgramCreateSelectTypeSection,
  ProgramPreviewContent,
  ProgramPreviewSection,
} from '@/components/template'
import { Button } from '@/components/ui/button'
import { GetGymResult } from '@/types'

export const metadata: Metadata = {
  title: 'MeetRun | プログラム新規作成',
  description: 'MeetRunのプログラム新規作成ページです。アカウントがあれば誰でもプログラムを作成することができます。',
}

interface SearchParamsProps {
  searchParams: {
    gymId: string | undefined
    type: ProgramType | undefined
    isPreview: boolean | undefined
  }
}

export default async function ProgramsCreatePage({ searchParams }: SearchParamsProps) {
  let gymData: GetGymResult | undefined
  const { gymId, type, isPreview } = searchParams

  const currentUser = await getCurrentUser()
  const programIdsResult = await getProgramIds()

  if (!currentUser.success || !currentUser.user) {
    redirect('/')
  }

  if (gymId) {
    const result = await getGymById(gymId)
    gymData = result.data
  }

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <MainPageContent
          coverImage="/image/common/fitness-2.jpg"
          title={gymData ? `MeetRun${gymData.name}でプログラムを作成する` : 'プログラムを作成する'}
          headContents={
            <Button size={'sm'} variant={'transparent'}>
              <Link href="/programs/about">プログラム作成について</Link>
            </Button>
          }
        />
      }
    >
      {/* gymDataがない（選択しているジムがない）場合はMAPからジムを選択するコンポーネントを表示 */}
      {!gymData && (
        <section>
          <Heading
            tag="h2"
            text="ジムを選択する"
            subText="Select Gym"
            description={<p className="text-sm text-slate-500 font-bold">STEP 1 / 3</p>}
          />
          <ProgramCreateSelectGymSection />
        </section>
      )}

      {/* ジムが選択されているがタイプが未選択の場合はプログラム種別を選択するコンポーネントを表示 */}
      {gymData && !type && (
        <section>
          <Heading
            tag="h2"
            text="プログラムの種別を選択する"
            subText="Select Type"
            description={<p className="text-sm text-slate-500 font-bold">STEP 2 / 3</p>}
          />
          <ProgramCreateSelectTypeSection />
        </section>
      )}

      {/* プログラムの種別がREGULAR */}
      {gymData && type === 'REGULAR' && (
        <CreateRegularProgramProvider
          creatorId={currentUser.user.id}
          gymId={gymData.id}
          currentProgramIds={programIdsResult.data || []}
        >
          {/* クエリパラメータにisPreviewがあればプレビュー画面コンポーネントを表示する | なければフォームのコンポーネントを表示 */}
          {isPreview ? (
            <ProgramPreviewSection
              previewContent={<ProgramPreviewContent gymData={gymData} />}
              submitContent={<CreateRegularProgramButton />}
            />
          ) : (
            <section>
              <Heading
                tag="h2"
                text="定期開催プログラム"
                subText="Create Regular Program"
                description={<p className="text-sm text-slate-500 font-bold">STEP 3 / 3</p>}
              />
              <CreateRegularProgramForm />
            </section>
          )}
        </CreateRegularProgramProvider>
      )}

      {/* プログラムの種別がREQUEST */}
      {gymData && type === 'REQUEST' && (
        <CreateRequestProgramProvider
          creatorId={currentUser.user.id}
          gymId={gymData.id}
          currentProgramIds={programIdsResult.data || []}
        >
          {/* クエリパラメータにisPreviewがあればプレビュー画面コンポーネントを表示する | なければフォームのコンポーネントを表示 */}
          {isPreview ? (
            <ProgramPreviewSection
              previewContent={<ProgramPreviewContent gymData={gymData} />}
              submitContent={<CreateRegularProgramButton />}
            />
          ) : (
            <section>
              <Heading
                tag="h2"
                text="リクエストプログラム"
                subText="Create Request Program"
                description={<p className="text-sm text-slate-500 font-bold">STEP 3 / 3</p>}
              />
              <CreateRequestProgramForm />
            </section>
          )}
        </CreateRequestProgramProvider>
      )}

      {/* プログラムの種別がSPOT */}
      {gymData && type === 'SPOT' && (
        <CreateSpotProgramProvider
          creatorId={currentUser.user.id}
          gymId={gymData.id}
          currentProgramIds={programIdsResult.data || []}
        >
          {/* クエリパラメータにisPreviewがあればプレビュー画面コンポーネントを表示する | なければフォームのコンポーネントを表示 */}
          {isPreview ? (
            <ProgramPreviewSection
              previewContent={<ProgramPreviewContent gymData={gymData} />}
              submitContent={<CreateSpotProgramButton />}
            />
          ) : (
            <section>
              <Heading
                tag="h2"
                text="スポットプログラム"
                subText="Create Spot Program"
                description={<p className="text-sm text-slate-500 font-bold">STEP 3 / 3</p>}
              />
              <CreateSpotProgramForm />
            </section>
          )}
        </CreateSpotProgramProvider>
      )}
    </PageContainer>
  )
}
