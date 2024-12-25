import type { Metadata } from 'next'

import { getUsers } from '@/actions'
import { UserModalButtom } from '@/components/action'
import { UserIndexCard } from '@/components/card'
import { Heading, Pagination } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { MainTopContent } from '@/components/template'
import { AGE, FETCH_USER_LIMIT, GENDER, JOB } from '@/constants'
import { UserSearchParams } from '@/types'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

async function fetchUsersAndCount({ searchParams }: UserSearchParams) {
  const result = await getUsers({ searchParams })
  if (!result.success)
    return {
      count: 0,
      users: undefined,
    }
  return result.data
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'MeetRun | メンバー一覧',
    description:
      'ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
  }
}

export default async function UsersPage({ searchParams }: UserSearchParams) {
  const { count, users } = await fetchUsersAndCount({ searchParams })
  const { gender, age, job, requireMatching, keyword, prefectureCode, cityCode, page } = searchParams

  const hasQuery =
    !!gender || !!age || !!job || !!requireMatching || !!keyword || !!prefectureCode || !!cityCode || !!page

  return (
    <PageContainer
      containerSize="md"
      topContent={
        <MainTopContent
          coverImage={'/image/common/meet-1.jpg'}
          title={'メンバー一覧'}
          headContents={
            <div className="flex flex-col gap-y-4 items-center">
              <div className="flex flex-col items-center text-white font-bold">
                <div className="flex justify-center gap-x-2">
                  {prefectureCode && <p>{convertPrefectureCodeToName(prefectureCode)}</p>}
                  {cityCode && <p>{convertCityCodeToName(cityCode)}</p>}
                  {gender && <p>{GENDER[gender]}</p>}
                  {age && <p>{AGE[age]}</p>}
                  {job && <p>{JOB[job]}</p>}
                </div>
                <div className="flex justify-center gap-x-2">{keyword && <p>キーワード &quot;{keyword}&quot;</p>}</div>
                <p>{count}件のメンバーがヒットしました</p>
                {!hasQuery && <p>検索条件を絞ってください</p>}
              </div>

              <UserModalButtom searchParams={searchParams} />
            </div>
          }
        />
      }
    >
      <section>
        <Heading
          tag="h2"
          text="ユーザー一覧"
          subText="MeetRun Members"
          description={
            count ? (
              <p className="text-sm text-slate-500">{count}件のメンバーがヒットしました</p>
            ) : (
              '該当するメンバーはいません'
            )
          }
        />
        <GridContainer minmax={240} gap={4}>
          {users && users.map((user) => <UserIndexCard key={user.id} user={user} />)}
        </GridContainer>
      </section>
      <section>
        <Pagination currentPage={page ? Number(page) : 1} totalPage={Math.ceil(count / FETCH_USER_LIMIT)} />
      </section>
    </PageContainer>
  )
}
