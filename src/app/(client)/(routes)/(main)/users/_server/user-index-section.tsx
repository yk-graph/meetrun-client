import { UserIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { SearchTermTemplate } from '@/components/template'
import { Badge } from '@/components/ui/badge'
import { UserIndexResponse, UserIndexSearchParams } from '@/types'
import { convertCityCodeToName, convertPrefectureCodeToName, generateProgramIndexQuery } from '@/utils'

async function fetchUsers(searchParams: UserIndexSearchParams): Promise<UserIndexResponse[]> {
  const query = generateProgramIndexQuery(searchParams)

  const res = await fetch(`${process.env.API_URL}/users?${query}`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function UserIndexSection({ searchParams }: { searchParams: UserIndexSearchParams }) {
  const { prefectureCode, cityCode, keyword } = searchParams

  const users = await fetchUsers(searchParams)

  return (
    <section className="space-y-4">
      <>
        <Heading tag="h2" text="メンバー一覧" subText="MeetRun's Members" noMargin />
        {/* 絞り込み条件 */}
        <SearchTermTemplate>
          <>
            {prefectureCode && <Badge variant={'outline'}>{convertPrefectureCodeToName(Number(prefectureCode))}</Badge>}
            {cityCode && <Badge variant={'outline'}>{convertCityCodeToName(Number(cityCode))}</Badge>}
            {keyword && <Badge variant={'outline'}>キーワード : {keyword}</Badge>}
          </>
        </SearchTermTemplate>
      </>
      {/* プログラム一覧 */}
      <GridContainer minmax={160} gap={4}>
        {users.map((user) => (
          <UserIndexCard key={user.id} user={user} />
        ))}
      </GridContainer>
    </section>
  )
}

export default UserIndexSection
