import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'
import { GymIndexSearchParams } from '@/types'

import GymResult from './_server/gym-result'
import GymSearchBox from './_server/gym-search-box'

export default async function AdminGymsPage({ searchParams }: { searchParams: GymIndexSearchParams }) {
  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold text-slate-500">ジム一覧</h1>
      <Suspense fallback={<LoadingDot />}>
        <GymSearchBox />
      </Suspense>

      <Suspense fallback={<LoadingDot />}>
        <GymResult {...searchParams} />
      </Suspense>
    </section>
  )
}
