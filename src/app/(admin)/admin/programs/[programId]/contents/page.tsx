import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'

import CurrentProgramContents from './_server/current-program-contents'
import GymIndex from './_server/gym-index'

export default async function AdminProgramContentsPage({ params }: { params: { programId: string } }) {
  return (
    <section className="space-y-4">
      <h1 className="text-lg">ジムとの連携情報</h1>
      <div className="space-y-8">
        {/* 連携済みのジム */}
        <Suspense fallback={<LoadingDot />}>
          <CurrentProgramContents programId={params.programId} />
        </Suspense>
        {/* ジム一覧 */}
        <Suspense fallback={<LoadingDot />}>
          <GymIndex programId={params.programId} />
        </Suspense>
      </div>
    </section>
  )
}
