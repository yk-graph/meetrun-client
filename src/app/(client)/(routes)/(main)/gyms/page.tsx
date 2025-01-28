import type { Metadata } from 'next'
import dynamic from 'next/dynamic' // Tips: 描画するコンポーネントを必要になるまで読み込まないようにするテクニック | ページの初期ロード時間を短縮する方法

import { GymLocation } from '@/types'
import { LoadingDot } from '@/components/common'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || 'https://www.meetrun.jp'),
  title: 'MeetRun | ジム一覧',
  description:
    'ランニングやウォーキングなど、ミートランは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
  keywords: ['ミートラン', 'アウトドア', '運動', 'フィットネス', 'ジム', 'ランニング'],
  openGraph: { images: '/image/common/top-main.jpg' },
}

// Tips: dynamicを使ってimportする処理はPromiseを返すためthenメソッドを使う必要がある *mod はimportしたモジュール（コンポーネント）全体を指す | 1.import()は非同期操作で、モジュールを読み込む 2.読み込みが完了するとPromiseが解決される 3.thenで解決されたモジュールから必要なコンポーネントを取り出す
const GymMap = dynamic(() => import('@/components/map/gym-index/gym-map').then((mod) => mod), {
  loading: () => (
    <div className="h-svh w-screen">
      <LoadingDot height="full" />
    </div>
  ),
  ssr: false,
})

async function fetchGymLocations(): Promise<GymLocation[] | undefined> {
  const res = await fetch(`${process.env.API_URL}/locations`, {
    cache: 'no-cache',
  })
  if (!res.ok) return undefined
  return await res.json()
}

export default async function GymsPage() {
  const gymLocations = await fetchGymLocations()

  return (
    <div className="w-screen relative">
      {gymLocations && <GymMap gymLocations={gymLocations} buttonLabel="詳細を見る" prefixHref="/gyms/" />}
    </div>
  )
}
