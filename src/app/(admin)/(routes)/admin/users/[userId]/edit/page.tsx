import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'

import UpdateGymSection from './_server/update-user-section'

export default async function AdminUserUpdatePage({ params }: { params: { userId: string } }) {
  return (
    <Suspense fallback={<LoadingDot />}>
      <UpdateGymSection userId={params.userId} />
    </Suspense>
  )
}
