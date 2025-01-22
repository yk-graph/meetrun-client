import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'

import { GymResult } from './_server/gym-result'

export default async function AdminGymsPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold text-slate-500">ジム一覧</h1>
      <Suspense fallback={<LoadingDot />}>
        <GymResult />
      </Suspense>
    </section>
  )
}
