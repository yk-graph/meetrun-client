import { Suspense } from 'react'

import { LoadingDot } from '@/components/common'

import GymStationCheckerPanel from './_components/gym-station-checker-panel'
import EntryNewArrivalPanel from './_server/entry-new-arrival-panel'
import GymAreaPanel from './_server/gym-area-panel'
import MatchNewArrivalPanel from './_server/match-new-arrival-panel'
import ProgramCategoryPanel from './_server/program-category-panel'
import UserNewArrivalPanel from './_server/user-new-arrival-panel'

export default async function AdminPage() {
  return (
    <div className="flex flex-wrap gap-8">
      {/* 新着エントリー */}
      <div className="w-full">
        <Suspense fallback={<LoadingDot />}>
          <EntryNewArrivalPanel />
        </Suspense>
      </div>

      {/* 新着リクエスト */}
      <div className="w-full">
        <Suspense fallback={<LoadingDot />}>
          <MatchNewArrivalPanel />
        </Suspense>
      </div>

      <div className="flex flex-col gap-y-8 w-[calc(50%-16px)]">
        {/* 登録ジム */}
        <Suspense fallback={<LoadingDot />}>
          <GymAreaPanel />
        </Suspense>

        {/* 登録プログラム */}
        <Suspense fallback={<LoadingDot />}>
          <ProgramCategoryPanel />
        </Suspense>

        {/* 登録ユーザー */}
        <Suspense fallback={<LoadingDot />}>
          <UserNewArrivalPanel />
        </Suspense>
      </div>

      <div className="flex flex-col gap-y-8 w-[calc(50%-16px)]">
        {/* 登録ジムチェッカー */}
        <Suspense fallback={<LoadingDot />}>
          <GymStationCheckerPanel />
        </Suspense>
      </div>
    </div>
  )
}
