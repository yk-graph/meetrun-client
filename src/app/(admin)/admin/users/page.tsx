import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'
import { UserIndexSearchParams } from '@/types'

import UserResult from './_server/user-result'
import UserSearchBox from './_server/user-search-box'

export default async function AdminUsersPage({ searchParams }: { searchParams: UserIndexSearchParams }) {
  return (
    <section className="space-y-4">
      <h1 className="text-lg">ユーザー一覧</h1>
      <Suspense fallback={<LoadingDot />}>
        <UserSearchBox />
      </Suspense>

      <Suspense fallback={<LoadingDot />}>
        <UserResult {...searchParams} />
      </Suspense>
    </section>
  )
}
