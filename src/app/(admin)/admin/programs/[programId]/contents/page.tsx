import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'
import { GymIndexSearchParams } from '@/types'

import ConnectedGymIndex from './_server/connected-gym-index'
import GymIndex from './_server/gym-index'
import GymSearch from './_server/gym-search'

export default async function AdminProgramContentsPage({
  params,
  searchParams,
}: {
  params: { programId: string }
  searchParams: GymIndexSearchParams
}) {
  return (
    <section className="space-y-4">
      <h1 className="text-lg">ジムとの連携情報</h1>
      <div className="space-y-8">
        {/* 連携済みのジム */}
        <Suspense fallback={<LoadingDot />}>
          <ConnectedGymIndex programId={params.programId} />
        </Suspense>
        {/* ジム絞り込み */}
        <Suspense fallback={<LoadingDot />}>
          <GymSearch />
        </Suspense>
        {/* ジム一覧 */}
        <Suspense fallback={<LoadingDot />}>
          <GymIndex programId={params.programId} searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  )
}
