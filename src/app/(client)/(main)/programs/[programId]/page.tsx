import type { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'
import { ParallaxContainer, ParallaxContentsContainer } from '@/components/container'
import { PROGRAM_CATEGORY } from '@/constants'
import { type ProgramResponse } from '@/types'

import ContentsCount from './_server/contents-count'
import CreatorDetailSection from './_server/creator-detail-section'
import ProgramDetailSection from './_server/program-detail-section'
import ProgramGymSection from './_server/program-gym-section'

interface Props {
  params: { programId: string }
}

// program情報を取得する関数
async function fetchProgram(programId: string): Promise<ProgramResponse | null> {
  const res = await fetch(`${process.env.API_URL}/programs/${programId}`, {
    next: { revalidate: 60 },
  })
  return res.ok ? await res.json() : null
}

// metadataを生成する関数
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const program = await fetchProgram(params.programId)

  // 親メタデータにアクセスして拡張する（置換しない）ことができます
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: program?.metaTitle || 'MeetRunのジム情報',
    description:
      program?.metaDescription ||
      'ランニングやウォーキングなど、ミートランは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
    keywords: ['ミートラン', 'アウトドア', '運動', 'フィットネス', 'ジム', 'ランニング'],
    openGraph: {
      images: [program?.imageUrl || '/image/common/top-main.jpg', ...previousImages],
    },
  }
}

export default async function ProgramDetailPage({ params }: Props) {
  const program = await fetchProgram(params.programId)

  if (!program) notFound()

  return (
    <ParallaxContainer imageUrl={program.imageUrl}>
      {/* FirstView */}
      <section className="relative h-svh w-full">
        <div className="absolute z-10 inset-0 bg-black/25" />
        <div className="absolute z-10 inset-0 my-auto h-fit w-fit flex flex-col gap-y-2 m-container">
          <p className="text-white/75 font-hPro6">{PROGRAM_CATEGORY[program.category]}</p>
          <h1 className="sm:leading-10 text-xl sm:text-2xl text-white font-hPro6 whitespace-pre-wrap">
            {program.title}
          </h1>
          <div className="h-[1px] w-20 bg-white" />
          <p className="text-white font-hPro6">{program.fee}</p>
        </div>
      </section>

      {/* プログラムについて */}
      <Suspense fallback={<LoadingDot />}>
        <ProgramDetailSection programId={program.id} />
      </Suspense>

      {/* プログラム提供者 */}
      <Suspense fallback={<LoadingDot />}>
        <CreatorDetailSection programId={program.id} />
      </Suspense>

      <ParallaxContentsContainer title="プログラムを受けられるジム" height={320}>
        <ContentsCount programId={program.id} />
      </ParallaxContentsContainer>

      {/* 提供ジム */}
      <ProgramGymSection programId={program.id} />
    </ParallaxContainer>
  )
}
