import { Suspense } from 'react'

import GymFormContents from './_server/gym-form-contents'

import { LoadingDot } from '@/components/common'

export default async function AdminGymEditPage({ params }: { params: { gymId: string } }) {
  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold text-slate-500">ジム編集</h1>
      <Suspense fallback={<LoadingDot />}>
        <GymFormContents gymId={params.gymId} />
      </Suspense>
    </section>
  )
}
