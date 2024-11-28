import { ProgramType } from '@prisma/client'
import { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { getCurrentUser, getGymById, getGymLocations, getProgramIds } from '@/actions'
import { ProgramTypeCard } from '@/components/card'
import { Heading } from '@/components/common'
import { PageContainer } from '@/components/container'
import { CreateRegularProgramButton, CreateRegularProgramForm, CreateRegularProgramProvider } from '@/components/form'
import { MainPageContent, ProgramPreviewContent } from '@/components/template'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { PROGRAM_TYPE } from '@/constants'
import { GetGymResult } from '@/types'

export const metadata: Metadata = {
  title: 'MeetRun | プログラム新規作成',
  description: 'MeetRunのプログラム新規作成ページです。アカウントがあれば誰でもプログラムを作成することができます。',
}

const GymMap = dynamic(() => import('@/components/map/gym/gym-map'), {
  ssr: false,
})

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
  const gymLocationResult = await getGymLocations()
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
      containersize="sm"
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
      {!gymData && (
        <section>
          <Heading tag="h2" text="ジムを選択する" subText="Select Gym" />
          <GymMap gymLocations={gymLocationResult.data} buttonLabel="選択する" prefixHref="/programs/new?gymId=" />
        </section>
      )}

      {gymData && !type && (
        <section>
          <Heading tag="h2" text="プログラムの種別を選択する" subText="Select Type" />
          <div className="space-y-8">
            {(Object.keys(PROGRAM_TYPE) as ProgramType[]).map((key) => (
              <ProgramTypeCard key={key} type={key} />
            ))}
          </div>
        </section>
      )}

      {gymData && type === 'REGULAR' && (
        <CreateRegularProgramProvider
          creatorId={currentUser.user.id}
          gymId={gymData.id}
          currentProgramIds={programIdsResult.data || []}
        >
          {isPreview ? (
            <>
              <p className="text-sm text-center pb-8 sm:pb-16">ここから下はプレビュー画面です</p>
              <section id="preview" className="my-0 mx-[calc(50%-50vw)] w-screen">
                <ProgramPreviewContent gymData={gymData} />
              </section>
              <Separator />
              <CreateRegularProgramButton />
            </>
          ) : (
            <section>
              <Heading tag="h2" text="定期開催プログラム" subText="Create Regular Program" />
              <CreateRegularProgramForm />
            </section>
          )}
        </CreateRegularProgramProvider>
      )}

      {type === 'REQUEST' && (
        <section>
          <Heading tag="h2" text="リクエストプログラム" subText="Create Request Program" />
        </section>
      )}

      {type === 'SPOT' && (
        <section>
          <Heading tag="h2" text="スポットプログラム" subText="Create Spot Program" />
        </section>
      )}
    </PageContainer>
  )
}
