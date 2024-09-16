import { getPrograms } from '@/actions/programs'
import { ProgramSearchButton } from '@/components/action-button'
import { ProgramCard } from '@/components/card'
import { HeadingWithSubtitle, Pagination, SearchResultDisplay } from '@/components/common'
import { CardContainer, MainPageContainer } from '@/components/container'
import { FETCH_PROGRAM_LIMIT } from '@/constants'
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

  const result = await getPrograms({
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

  const { programs, count } = result

  return (
    <MainPageContainer
      coverImage="/images/common/programs-main.jpg"
      title="気になるプログラムを探す"
      headContents={<ProgramSearchButton searchParams={searchParams} />}
    >
      <section>
        <HeadingWithSubtitle heading="展開しているプログラム" subTitle="Enjoy Programs" />
        <SearchResultDisplay result={`${count}プログラム`} searchTermStrings={searchTermStrings} />

        {programs && (
          <CardContainer size={'large'}>
            {programs.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </CardContainer>
        )}
      </section>

      <section>
        <Pagination
          pageType="program"
          currentPage={page ? Number(page) : 1}
          totalPage={Math.ceil(count / FETCH_PROGRAM_LIMIT)}
          hasPageParams={!!page}
          hasParams={hasParams}
          searchParams={searchParams}
        />
      </section>
    </MainPageContainer>
  )
}

export default ProgramsPage
