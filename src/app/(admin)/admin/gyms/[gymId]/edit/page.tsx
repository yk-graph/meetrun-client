import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'

import GymContents from './_server/gym-contents'
import UpdateGymSection from './_server/update-gym-section'

export default async function AdminGymUpdatePage({ params }: { params: { gymId: string } }) {
  return (
    <section className="space-y-8">
      <Suspense fallback={<LoadingDot />}>
        <GymContents gymId={params.gymId} />
      </Suspense>

      <Suspense fallback={<LoadingDot />}>
        <UpdateGymSection gymId={params.gymId} />
      </Suspense>
    </section>
  )
}
