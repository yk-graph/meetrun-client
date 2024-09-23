import { getGyms } from '@/actions/gyms'
import { Heading, MenuAccordion } from '@/app/(admin)/_components/common'
import { PageContainer, TableContainerWithHeader } from '@/app/(admin)/_components/container'
import { GymSearchForm } from '@/app/(admin)/_components/form'
import { GymRow, TableHead } from '@/app/(admin)/_components/table'
import { Pagination } from '@/components/common'

import {
  FETCH_GYM_LIMIT,
  TABLE_DATA_WIDTH_INDEX_GYM_BUTTONS,
  TABLE_DATA_WIDTH_INDEX_GYM_NAME,
  TABLE_DATA_WIDTH_INDEX_GYM_PREFCITY,
  TABLE_DATA_WIDTH_USER,
} from '@/constants'
import { GymSearchParams } from '@/types'
import { formatQueryStringsToNumbers, formatQueryToTerms } from '@/utils'

const items = [
  { label: 'ジム名', width: TABLE_DATA_WIDTH_INDEX_GYM_NAME },
  { label: 'オーナー', width: TABLE_DATA_WIDTH_USER },
  { label: '所在地', width: TABLE_DATA_WIDTH_INDEX_GYM_PREFCITY },
  { label: '集合場所' },
  { label: '最寄り駅' },
  { label: '詳細', width: TABLE_DATA_WIDTH_INDEX_GYM_BUTTONS },
]

const AdminGymsPage = async ({ searchParams }: { searchParams: GymSearchParams }) => {
  const { prefecture, city, keyword, page } = searchParams

  const hasParams = !!prefecture || !!city || !!keyword

  // クエリパラメーターを取得して検索条件を文字列に変換する処理
  const searchTermStrings = formatQueryToTerms({
    prefectureQuery: prefecture,
    cityQuery: city,
    keywordQuery: keyword,
  })

  const result = await getGyms({
    params: {
      prefecture: formatQueryStringsToNumbers({ type: 'prefecture', prefectureQuery: prefecture }),
      city: formatQueryStringsToNumbers({ type: 'city', cityQuery: city }),
      keyword,
      page,
    },
  })

  if (!result) {
    return null
  }

  const { gyms, count } = result

  return (
    <PageContainer>
      <Heading title="ジム一覧" tag="h1" />

      <MenuAccordion>
        <GymSearchForm />
      </MenuAccordion>

      <section className="flex-1">
        {gyms ? (
          <TableContainerWithHeader tableHead={<TableHead headerItems={items} />}>
            {gyms.map((gym) => (
              <GymRow key={gym.id} gym={gym} />
            ))}
          </TableContainerWithHeader>
        ) : (
          <p className="text-sm text-slate-500">... 該当のデータがありません ...</p>
        )}
      </section>

      <section>
        <Pagination
          pageType="adminGym"
          currentPage={page ? Number(page) : 1}
          totalPage={Math.ceil(count / FETCH_GYM_LIMIT)}
          hasPageParams={!!page}
          hasParams={hasParams}
          searchParams={searchParams}
        />
      </section>
    </PageContainer>
  )
}

export default AdminGymsPage
