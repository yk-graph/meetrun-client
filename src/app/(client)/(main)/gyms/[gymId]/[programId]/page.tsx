import type { Metadata, ResolvingMetadata } from 'next'
import { getGymProgram } from '@/actions'
import { notFound } from 'next/navigation'

import { PageContainer } from '@/components/container'
import { ProgramPageContent } from '@/components/template'
import { WEEKDAY } from '@/constants'

interface Props {
  params: { gymId: string; programId: string }
  searchParams: { type: 'regular' | 'request'; date: string; week: string; time: string }
}

async function fetchGymProgram(gymId: string, programId: string, week?: string) {
  const result = await getGymProgram(gymId, programId, week)
  if (!result.success) return undefined
  return result.data
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { gymId, programId } = params
  const gymProgram = await fetchGymProgram(gymId, programId)

  if (!gymProgram) {
    notFound()
  }

  // 親メタデータにアクセスして拡張する（置換しない）ことができます
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: ` MeetRun${gymProgram.gym.name} | ${gymProgram.program.title}`,
    description: `${gymProgram.program.description}`,
    openGraph: {
      images: [`${gymProgram.program.imageUrl}`, ...previousImages],
    },
  }
}

export default async function GymProgramPage({ params, searchParams }: Props) {
  const { gymId, programId } = params
  const { type, date, week, time } = searchParams
  const gymProgram = await fetchGymProgram(gymId, programId, week)

  if (!gymProgram) {
    notFound()
  }

  return (
    <PageContainer
      containerSize="md"
      topContent={
        <ProgramPageContent
          coverImage={gymProgram.program.imageUrl}
          title={gymProgram.program.title}
          headline={
            type === 'regular'
              ? `${date.replace(/-/g, '/')} (${WEEKDAY[Number(week) as keyof typeof WEEKDAY]}) ${time}~`
              : type === 'request'
              ? 'リクエスト受付中！'
              : ''
          }
          description={gymProgram.program.description}
          bottomContents={<button>ぼたん！！</button>}
        />
      }
    >
      <div>Now Building...!!</div>
      <div>ここでプログラムの詳細情報とエントリーができる</div>
    </PageContainer>
  )
}
