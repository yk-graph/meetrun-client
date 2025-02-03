import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'

import ProgramContents from './_server/program-contents'
import UpdateProgramSection from './_server/update-programSection'

export default async function AdminProgramUpdatePage({ params }: { params: { programId: string } }) {
  return (
    <section className="space-y-8">
      <Suspense fallback={<LoadingDot />}>
        <ProgramContents programId={params.programId} />
      </Suspense>

      <Suspense fallback={<LoadingDot />}>
        <UpdateProgramSection programId={params.programId} />
      </Suspense>
    </section>
  )
}
