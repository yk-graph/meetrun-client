import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'
import { ProgramIndexSearchParams } from '@/types'

import ProgramSearchBox from './_server/program-search-box'
import ProgramResult from './_server/program-result'

export default async function AdminProgramsPage({ searchParams }: { searchParams: ProgramIndexSearchParams }) {
  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold text-slate-500">プログラム一覧</h1>
      <Suspense fallback={<LoadingDot />}>
        <ProgramSearchBox />
      </Suspense>

      <Suspense fallback={<LoadingDot />}>
        <ProgramResult {...searchParams} />
      </Suspense>
    </section>
  )
}
