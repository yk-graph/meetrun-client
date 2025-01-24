import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'

export default async function AdminProgramNewPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold text-slate-500">プログラム作成</h1>
      <Suspense fallback={<LoadingDot />}>hoge</Suspense>
    </section>
  )
}
