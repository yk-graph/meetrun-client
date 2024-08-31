type FormatQueryStringsToNumbersType = {
  type: 'prefecture' | 'city' | 'gender' | 'age' | 'job'
  prefectureQuery?: string[] | string | null // 都道府県のクエリパラメーター
  cityQuery?: string[] | string | null // 市区町村のクエリパラメーター
  genderQuery?: string[] | string | null // 性別のクエリパラメーター
  ageQuery?: string[] | string | null // 年齢のクエリパラメーター
  jobQuery?: string[] | string | null // 職業のクエリパラメーター
}

export function formatQueryStringsToNumbers({
  type,
  prefectureQuery,
  cityQuery,
  genderQuery,
  ageQuery,
  jobQuery,
}: FormatQueryStringsToNumbersType): number[] | undefined {
  let queryPrefectureNumbers: number[] | undefined // 都道府県のクエリパラメーターの数値型を格納する配列
  let queryCityNumbers: number[] | undefined // 市区町村のクエリパラメーターの数値型を格納する配列
  let queryGenderNumbers: number[] | undefined // 性別のクエリパラメーターの数値型を格納する配列
  let queryAgeNumbers: number[] | undefined // 年齢のクエリパラメーターの数値型を格納する配列
  let queryJobNumbers: number[] | undefined // 職業のクエリパラメーターの数値型を格納する配列

  switch (type) {
    case 'prefecture':
      if (Array.isArray(prefectureQuery)) {
        queryPrefectureNumbers = prefectureQuery.map((item) => Number(item))
      } else if (prefectureQuery) {
        queryPrefectureNumbers = [Number(prefectureQuery)]
      } else {
        queryPrefectureNumbers = undefined
      }
      return queryPrefectureNumbers

    case 'city':
      if (Array.isArray(cityQuery)) {
        queryCityNumbers = cityQuery.map((item) => Number(item))
      } else if (cityQuery) {
        queryCityNumbers = [Number(cityQuery)]
      } else {
        queryCityNumbers = undefined
      }
      return queryCityNumbers

    case 'gender':
      if (Array.isArray(genderQuery)) {
        queryGenderNumbers = genderQuery.map((item) => Number(item))
      } else if (genderQuery) {
        queryGenderNumbers = [Number(genderQuery)]
      } else {
        queryGenderNumbers = undefined
      }
      return queryGenderNumbers

    case 'age':
      if (Array.isArray(ageQuery)) {
        queryAgeNumbers = ageQuery.map((item) => Number(item))
      } else if (ageQuery) {
        queryAgeNumbers = [Number(ageQuery)]
      } else {
        queryAgeNumbers = undefined
      }
      return queryAgeNumbers

    case 'job':
      if (Array.isArray(jobQuery)) {
        queryJobNumbers = jobQuery.map((item) => Number(item))
      } else if (jobQuery) {
        queryJobNumbers = [Number(jobQuery)]
      } else {
        queryJobNumbers = undefined
      }
      return queryJobNumbers

    default:
      return undefined
  }
}
