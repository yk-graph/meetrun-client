import qs from 'query-string'

import {
  ContentIndexSearchParams,
  GymIndexSearchParams,
  ProgramIndexSearchParams,
  UserIndexSearchParams,
} from '@/types'

export function generateGymIndexQuery(searchParams: GymIndexSearchParams) {
  const query = qs.stringify({
    prefectureCode: searchParams.prefectureCode || undefined,
    cityCodes: searchParams.cityCodes && !!searchParams.cityCodes.length ? searchParams.cityCodes : undefined,
    lineCode: searchParams.lineCode || undefined,
    stationCodes:
      searchParams.stationCodes && !!searchParams.stationCodes.length ? searchParams.stationCodes : undefined,
    staffId: searchParams.staffId || undefined,
    keyword: searchParams.keyword || undefined,
    lat: searchParams.lat || undefined,
    lng: searchParams.lng || undefined,
    page: searchParams.page || undefined,
    take: searchParams.take || undefined,
    order: searchParams.order || undefined,
  })

  return query
}

export function generateProgramIndexQuery(searchParams: ProgramIndexSearchParams) {
  const query = qs.stringify({
    creatorId: searchParams.creatorId || undefined,
    categories: searchParams.categories && !!searchParams.categories.length ? searchParams.categories : undefined,
    keyword: searchParams.keyword || undefined,
    page: searchParams.page || undefined,
    order: searchParams.order || undefined,
  })

  return query
}

export function generateContentIndexQuery(searchParams: ContentIndexSearchParams) {
  const query = qs.stringify({
    companyCode: searchParams.companyCode || undefined,
    lineCode: searchParams.lineCode || undefined,
    stationCode: searchParams.stationCode || undefined,
    category: searchParams.category || undefined,
    keyword: searchParams.keyword || undefined,
    page: searchParams.page || undefined,
    take: searchParams.take || undefined,
    order: searchParams.order || undefined,
  })

  return query
}

export function generateUserIndexQuery(searchParams: UserIndexSearchParams) {
  const query = qs.stringify({
    prefectureCode: searchParams.prefectureCode || undefined,
    cityCode: searchParams.cityCode || undefined,
    keyword: searchParams.keyword || undefined,
    page: searchParams.page || undefined,
    take: searchParams.take || undefined,
    order: searchParams.order || undefined,
  })

  return query
}
