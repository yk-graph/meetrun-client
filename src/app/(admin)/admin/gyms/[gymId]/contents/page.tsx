import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'

import CurrentGymContents from './_server/current-gym-contents'
import ProgramIndex from './_server/program-index'

export default async function AdminGymContentsPage({ params }: { params: { gymId: string } }) {
  return (
    <section className="space-y-4">
      <h1 className="text-lg">プログラムとの連携情報</h1>
      <div className="space-y-8">
        {/* 連携済みのプログラム */}
        <Suspense fallback={<LoadingDot />}>
          <CurrentGymContents gymId={params.gymId} />
        </Suspense>
        {/* プログラム一覧 */}
        <Suspense fallback={<LoadingDot />}>
          <ProgramIndex gymId={params.gymId} />
        </Suspense>
      </div>
    </section>
  )
}
