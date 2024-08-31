import { getGyms } from '@/actions/gyms'
import { GymSearchButton } from '@/components/action-button'
import { GymCard } from '@/components/card'
import { HeadingWithSubtitle, Pagination, SearchResultDisplay } from '@/components/common'
import { CardContainer, MainPageContainer } from '@/components/container'
import { FETCH_GYM_LIMIT } from '@/constants'
import { ProgramSearchParams } from '@/types'
import { formatQueryStringsToNumbers, formatQueryToTerms } from '@/utils'

const ProgramsPage = async ({ searchParams }: { searchParams: ProgramSearchParams }) => {
  const { prefecture, city, type, keyword, page } = searchParams

  const hasParams = !!prefecture || !!city || !type || !!keyword

  // クエリパラメーターを取得して検索条件を文字列に変換する処理
  const searchTermStrings = formatQueryToTerms({
    prefectureQuery: prefecture,
    cityQuery: city,
    programTypeQuery: type,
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
    <MainPageContainer
      coverImage="/images/common/programs-main.jpg"
      title="気になるプログラムを探す"
      headContents={<GymSearchButton searchParams={searchParams} />}
    >
      <section>
        <HeadingWithSubtitle heading="アウトドアフィットネスジム" subTitle="Outdoor Gyms" />
        <SearchResultDisplay result={`${count}ヶ所`} searchTermStrings={searchTermStrings} />

        {gyms && (
          <CardContainer size={'medium'}>
            {gyms.map((gym) => (
              <GymCard key={gym.id} gym={gym} />
            ))}
          </CardContainer>
        )}
      </section>

      <section>
        <Pagination
          pageType="gym"
          currentPage={page ? Number(page) : 1}
          totalPage={Math.ceil(count / FETCH_GYM_LIMIT)}
          hasPageParams={!!page}
          hasParams={hasParams}
          searchParams={searchParams}
        />
      </section>
    </MainPageContainer>
  )
}

export default ProgramsPage
