import type { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getAllGymIds, getEventsByGymId, getGymById, getGymProgramsByGymId, getNearbyGyms } from '@/actions'
import { GymIndexCard, ProgramIndexCard } from '@/components/card'
import { Heading, LoadingDot } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { Avatar } from '@/components/image'
import { HeadingRowWithUnderline } from '@/components/row'
import { MainTopContent } from '@/components/template'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

interface Props {
  params: { gymId: string }
}

async function fetchGym(gymId: string) {
  const result = await getGymById(gymId)
  if (!result.success) return undefined
  return result.data
}

const InfoMap = dynamic(() => import('@/components/map/single/info-map').then((mod) => mod), {
  loading: () => <LoadingDot />,
  ssr: false,
})

// SSGとして生成するパラメータを返す関数
export async function generateStaticParams(): Promise<{ gymId: string }[]> {
  const gymIds = await getAllGymIds()

  if (!gymIds) return []
  return gymIds.map(({ id }) => ({ gymId: id }))
}

// metadataを生成する関数
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { gymId } = params
  const gym = await fetchGym(gymId)

  if (!gym) notFound()

  // 親メタデータにアクセスして拡張する（置換しない）ことができます
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: `MeetRun${gym.name} | ${gym.location}のアウトドアフィットネスジム`,
    description: `${gym.location}のアウトドアフィットネスジムです。運動したい方、ダイエットしたい方、身体を動かしたい方、お待ちしています！`,
    openGraph: {
      images: [`/image/gym/${gym.coverImage}`, ...previousImages],
    },
  }
}

export default async function GymPage({ params }: Props) {
  const { gymId } = params
  const gym = await fetchGym(gymId)

  if (!gym) notFound()

  return (
    <PageContainer
      containerSize="md"
      topContent={
        <MainTopContent
          coverImage={gym.coverImage}
          title={`MeetRun${gym.name}`}
          tagline={gym.tagline}
          addProgram
          gymId={gymId}
        />
      }
    >
      test
    </PageContainer>
  )
}
