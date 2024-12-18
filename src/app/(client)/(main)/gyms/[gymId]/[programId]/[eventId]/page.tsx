import type { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'

import { getEvent } from '@/actions'
import { EntryProgramButton } from '@/components/action'
import { PageContainer } from '@/components/container'
import { MainTopContent } from '@/components/template'

interface Props {
  params: { gymId: string; programId: string; eventId: string }
}

async function fetchEvent(gymId: string, programId: string, eventId: string) {
  const result = await getEvent(gymId, programId, eventId)
  if (!result.success) return undefined
  return result.data
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { gymId, programId, eventId } = params
  const event = await fetchEvent(gymId, programId, eventId)

  if (!event) {
    notFound()
  }

  // 親メタデータにアクセスして拡張する（置換しない）ことができます
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: ` MeetRun${event.gymProgram.gym.name} | ${event.gymProgram.program.title}`,
    description: `${event.gymProgram.program.description}`,
    openGraph: {
      images: [`${event.gymProgram.program.imageUrl}`, ...previousImages],
    },
  }
}

const InfoMap = dynamic(() => import('@/components/map/single/info-map'), {
  ssr: false,
})

export default async function GymEventPage({ params }: Props) {
  const { gymId, programId, eventId } = params
  const event = await fetchEvent(gymId, programId, eventId)

  if (!event) {
    notFound()
  }

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <MainTopContent
          coverImage={event.gymProgram.program.imageUrl}
          title={event.gymProgram.program.title}
          // headline={format(event.startAt, 'MM/dd HH:mm (E)', { locale: ja })}
          tagline={event.gymProgram.program.description}
        />
      }
    >
      <InfoMap lat={Number(event.gymProgram.gym.lat)} lng={Number(event.gymProgram.gym.lng)} />
    </PageContainer>
  )
}
