import type { Metadata, ResolvingMetadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'
import { PageContainer } from '@/components/container'
import { MainTopContent } from '@/components/template'
import { type GymResponse } from '@/types'

import DetailSection from './_server/detail-section'
import NearAreaGymsSection from './_server/near-area-gyms-section'
import NearAreaMembersSection from './_server/near-area-members-section'
import ProgramSection from './_server/program-section'
import RecommendSection from './_server/recommend-section'
import StaffSection from './_server/staff-section'
import TaglineSection from './_server/tagline-section'

interface Props {
  params: { gymId: string }
}

// gym情報を取得する関数
async function fetchGym(gymId: string): Promise<GymResponse | null> {
  const res = await fetch(`${process.env.API_URL}/gyms/${gymId}`, {
    next: { revalidate: 60 },
  })
  return res.ok ? await res.json() : null
}

// metadataを生成する関数
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const gym = await fetchGym(params.gymId)

  // 親メタデータにアクセスして拡張する（置換しない）ことができます
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: gym?.metaTitle || 'MeetRunのジム情報',
    description:
      gym?.metaDescription ||
      'ランニングやウォーキングなど、ミートランは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
    keywords: ['ミートラン', 'アウトドア', '運動', 'フィットネス', 'ジム', 'ランニング'],
    openGraph: {
      images: [gym?.imageUrl || '/image/common/top-main.jpg', ...previousImages],
    },
  }
}

export default async function GymDetailPage({ params }: Props) {
  const gym = await fetchGym(params.gymId)

  if (!gym) notFound()

  return (
    <PageContainer
      containerSize="md"
      topContent={
        <MainTopContent
          coverImage={gym.imageUrl}
          title={gym.name}
          headContents={
            <p className="sm:leading-8 text-lg sm:text-xl text-white text-center font-hPro6 whitespace-pre-wrap">
              {gym.subName}
            </p>
          }
          spFullHeight
        />
      }
    >
      <TaglineSection tagline={gym.tagline} />
      <Suspense fallback={<LoadingDot />}>
        <RecommendSection gymId={gym.id} />
      </Suspense>
      <StaffSection staffs={gym.staffs} />
      <ProgramSection gymId={gym.id} />
      <DetailSection gym={gym} />
      <Suspense fallback={<LoadingDot />}>
        <NearAreaMembersSection prefectureCode={gym.prefectureCode.toString()} cityCode={gym.cityCode.toString()} />
      </Suspense>
      <Suspense fallback={<LoadingDot />}>
        <NearAreaGymsSection lat={gym.lat.toString()} lng={gym.lng.toString()} gymId={gym.id} />
      </Suspense>
    </PageContainer>
  )
}
