import type { Metadata, ResolvingMetadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { PageContainer } from '@/components/container'
import { MainTopContent } from '@/components/template'
import { type ProgramResponse } from '@/types'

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
    <PageContainer
      containerSize="sm"
      topContent={
        <MainTopContent
          coverImage={program.imageUrl}
          title={program.title}
          bottomContents={
            <Link href={`/admin/programs/${program.id}/edit`} className="text-sm text-white">
              edit
            </Link>
          }
        />
      }
    >
      program
    </PageContainer>
  )
}
