import type { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { EntryContentButton } from '@/components/action'
import { LoadingDot } from '@/components/common'
import { PageContainer, ParallaxContainer, ParallaxContentsContainer } from '@/components/container'
import { MainTopContent } from '@/components/template'
import { type ContentResponse } from '@/types'

import ContentInfoSection from './_server/content-info-section'
import GymDetailSection from './_server/gym-detail-section'
import ProgramDetailSection from './_server/program-detail-section'
import CreatorDetailSection from './_server/creator-detail-section'

interface Props {
  params: { contentId: string }
}

// content情報を取得する関数
async function fetchContent(contentId: string): Promise<ContentResponse | null> {
  const res = await fetch(`${process.env.API_URL}/contents/${contentId}`, {
    next: { revalidate: 60 },
  })
  return res.ok ? await res.json() : null
}

// metadataを生成する関数
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const content = await fetchContent(params.contentId)

  // 親メタデータにアクセスして拡張する（置換しない）ことができます
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: content?.program.metaTitle || 'MeetRunのジムプログラム情報',
    description:
      content?.program.metaDescription ||
      'ランニングやウォーキングなど、ミートランは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
    keywords: ['ミートラン', 'アウトドア', '運動', 'フィットネス', 'ジム', 'ランニング'],
    openGraph: {
      images: [content?.program.imageUrl || '/image/common/fitness-0.jpg', ...previousImages],
    },
  }
}

export default async function ContentDetailPage({ params }: Props) {
  const content = await fetchContent(params.contentId)

  if (!content) notFound()

  return (
    <ParallaxContainer imageUrl={content.program.imageUrl}>
      {/* FirstView */}
      <section className="relative h-svh w-full">
        <div className="absolute z-10 inset-0 bg-black/25" />
        <div className="absolute z-10 inset-0 my-auto h-fit w-fit flex flex-col gap-y-2 m-container">
          <h2 className="sm:leading-10 text-xl sm:text-2xl text-white font-hPro6 whitespace-pre-wrap">
            {content.program.title}
          </h2>
          <p className="text-lg text-white font-hPro6">in {content.gym.location}</p>
        </div>
      </section>

      {/* プログラムについて */}
      <Suspense fallback={<LoadingDot />}>
        <ProgramDetailSection programId={content.programId} />
      </Suspense>

      {/* プログラム提供者 */}
      <Suspense fallback={<LoadingDot />}>
        <CreatorDetailSection programId={content.programId} />
      </Suspense>

      <ParallaxContentsContainer title="エントリー" height={320}>
        <p className="text-sm text-white text-center">一緒にジムを盛り上げてくれるメンバーを募集中です！</p>
      </ParallaxContentsContainer>

      {/* プログラム情報 */}
      <ContentInfoSection gymId={content.gymId} programId={content.programId} />
    </ParallaxContainer>
  )
}
