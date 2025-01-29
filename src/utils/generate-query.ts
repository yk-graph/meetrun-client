import qs from 'query-string'

import { GymIndexSearchParams, ProgramIndexSearchParams } from '@/types'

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
    order: searchParams.order || undefined,
  })

  return query
}

export function generateProgramIndexQuery(searchParams: ProgramIndexSearchParams) {
  const query = qs.stringify({
    creator: searchParams.creatorId || undefined,
    category: searchParams.category || undefined,
    keyword: searchParams.keyword || undefined,
    page: searchParams.page || undefined,
    order: searchParams.order || undefined,
  })

  return query
}
