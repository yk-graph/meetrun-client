import type { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'

import { Gym } from '@prisma/client'
import { GymResponse } from '@/types'

// gym情報を取得する関数
async function fetchGym(gymId: string): Promise<GymResponse | null> {
  const res = await fetch(`${process.env.API_URL}/gyms/${gymId}`, {
    cache: 'no-cache',
  })
  return res.ok ? res.json() : null
}

// SSGとして生成するパラメータを返す関数
export async function generateStaticParams(): Promise<{ gymId: string }[]> {
  const res = await fetch(`${process.env.API_URL}/gyms`, {
    cache: 'no-cache',
  })
  const gyms: Gym[] = await res.json()
  return gyms.map(({ id }) => ({ gymId: id }))
}

// metadataを生成する関数
export async function generateMetadata(
  { params }: { params: { gymId: string } },
  parent: ResolvingMetadata,
): Promise<Metadata> {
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
      images: [`/image/gym/${gym?.imageUrl} || '/image/common/top-main.jpg'`, ...previousImages],
    },
  }
}

export default async function GymDetailPage({ params }: { params: { gymId: string } }) {
  const gym = await fetchGym(params.gymId)

  if (!gym) notFound()

  return (
    <div>
      <h1>{gym.name}</h1>
      <p>{gym.tagline}</p>
    </div>
  )
}
