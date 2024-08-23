import { getGyms } from '@/actions/gyms'
import { GymSearchButton } from '@/components/action-button'
import { GymCard } from '@/components/card'
import { HeadingWithSubtitle, Pagination, SearchResultDisplay } from '@/components/common'
import { CardContainer, MainPageContainer } from '@/components/container'
import { FETCH_GYM_LIMIT } from '@/constants'
import { City, Prefecture } from '@/enums'
import { GymSearchParams } from '@/types'

const GymsPage = async ({ searchParams }: { searchParams: GymSearchParams }) => {
  const { prefecture, city, keyword, page } = searchParams

  const hasParams = !!prefecture || !!city || !!keyword

  const prefectureParamsNumbers = Array.isArray(prefecture)
    ? prefecture.map((item) => Number(item))
    : prefecture
    ? [Number(prefecture)]
    : undefined
  const cityParamsNumbers = Array.isArray(city) ? city.map((item) => Number(item)) : city ? [Number(city)] : undefined

  // パラメータの値を文字列に変換
  const prefectureParamsStrings = prefectureParamsNumbers?.map((item) => Prefecture[item]) || []
  const cityParamsStrings = cityParamsNumbers?.map((item) => City[item]) || []
  const searchParamsStrings = [
    ...prefectureParamsStrings,
    ...cityParamsStrings,
    keyword ? `キーワード : ${keyword}` : '',
  ].join(', ')

  const result = await getGyms({
    params: {
      prefecture: prefectureParamsNumbers,
      city: cityParamsNumbers,
      keyword,
      page,
    },
  })

  if (!result) {
    return null
  }

  const { gymCount, gyms } = result

  return (
    <MainPageContainer
      coverImage="/images/common/gyms-main.jpg"
      title="近くのジムを見つける"
      headContents={<GymSearchButton searchParams={searchParams} />}
    >
      <section>
        <HeadingWithSubtitle heading="アウトドアフィットネスジム" subTitle="Outdoor Gyms" />
        <SearchResultDisplay result={`${gymCount}ヶ所`} searchParamsStrings={searchParamsStrings} />

        {gyms && (
          <CardContainer size={'medium'}>
            {gyms.map((gym) => (
              <GymCard
                key={gym.id}
                name={gym.name}
                imageUrl={gym.imageUrl}
                href={`/gyms/${gym.id}`}
                prefecture={Prefecture[gym.prefectureId]}
                city={City[gym.cityId]}
              />
            ))}
          </CardContainer>
        )}
      </section>

      <section>
        <Pagination
          pageType="gym"
          currentPage={page ? Number(page) : 1}
          totalPage={Math.ceil(gymCount / FETCH_GYM_LIMIT)}
          hasPageParams={!!page}
          hasParams={hasParams}
          searchParams={searchParams}
        />
      </section>
    </MainPageContainer>
  )
}

export default GymsPage
