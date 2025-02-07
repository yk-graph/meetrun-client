import type { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'
import { ParallaxContainer, ParallaxContentsContainer } from '@/components/container'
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
    <ParallaxContainer imageUrl={gym.imageUrl}>
      {/* FirstView */}
      <section className="relative h-svh w-full">
        <div className="absolute z-10 inset-0 bg-black/25" />
        <div className="absolute z-10 inset-0 my-auto h-fit w-fit flex flex-col gap-y-2 m-container">
          <h2 className="text-lg text-white/75 font-bold">{gym.name}</h2>
          <p className="sm:leading-10 text-xl sm:text-2xl text-white font-hPro6 whitespace-pre-wrap">{gym.subName}</p>
          <p className="text-lg text-white font-hPro6">in {gym.location}</p>
        </div>
      </section>

      {/* ジム概要 */}
      <TaglineSection tagline={gym.tagline} />
      <Suspense fallback={<LoadingDot />}>
        <RecommendSection gymId={gym.id} />
      </Suspense>

      {/* 運営スタッフ */}
      <StaffSection staffs={gym.staffs} />

      {/* プログラム一覧 */}
      <ProgramSection gymId={gym.id} />

      {/* ジムの情報 */}
      <DetailSection gym={gym} />

      <ParallaxContentsContainer title="運営スタッフ募集中" height={320}>
        <p className="text-sm text-white text-center">
          {gym.name}では一緒にジムを盛り上げてくれるメンバーを募集中です！
        </p>
      </ParallaxContentsContainer>

      {/* 地元メンバー */}
      <Suspense fallback={<LoadingDot />}>
        <NearAreaMembersSection prefectureCode={gym.prefectureCode.toString()} cityCode={gym.cityCode.toString()} />
      </Suspense>

      {/* 近隣のジム */}
      <Suspense fallback={<LoadingDot />}>
        <NearAreaGymsSection lat={gym.lat.toString()} lng={gym.lng.toString()} gymId={gym.id} />
      </Suspense>
    </ParallaxContainer>
  )
}
