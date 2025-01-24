import type { Metadata } from 'next'
import dynamic from 'next/dynamic' // Tips: 描画するコンポーネントを必要になるまで読み込まないようにするテクニック | ページの初期ロード時間を短縮する方法

import { getGymLocations } from '@/actions'
import { LoadingDot } from '@/components/common'

export const metadata: Metadata = {
  title: 'MeetRun | ミートランのジム一覧',
  description:
    'ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
}

// Tips: dynamicを使ってimportする処理はPromiseを返すためthenメソッドを使う必要がある *mod はimportしたモジュール（コンポーネント）全体を指す | 1.import()は非同期操作で、モジュールを読み込む 2.読み込みが完了するとPromiseが解決される 3.thenで解決されたモジュールから必要なコンポーネントを取り出す
const GymMap = dynamic(() => import('@/components/map/gym-index/gym-map').then((mod) => mod), {
  loading: () => <LoadingDot />,
  ssr: false,
})

async function fetchGyms() {
  return await getGymLocations().then((res) => (res.success ? res.data : null))
}

export default async function GymsPage() {
  const gyms = await fetchGyms()

  return (
    <div className="w-screen relative">
      {gyms && <GymMap gymLocations={gyms} buttonLabel="詳細を見る" prefixHref="/gyms/" fullHeight />}
    </div>
  )
}
