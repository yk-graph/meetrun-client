import qs from 'query-string'

import { GymIndexSearchParams } from '@/types'

export function generateGymIndexQuery(searchParams: GymIndexSearchParams) {
  const { prefectureCode, cityCodes, lineCode, stationCodes, staffId, keyword, page, order } = searchParams

  const query = qs.stringify({
    prefectureCode: prefectureCode || undefined,
    cityCodes: cityCodes && !!cityCodes.length ? cityCodes : undefined,
    lineCode: lineCode || undefined,
    stationCodes: stationCodes && !!stationCodes.length ? stationCodes : undefined,
    staffId: staffId || undefined,
    keyword: keyword || undefined,
    page: page || undefined,
    order: order || undefined,
  })

  return query
}
