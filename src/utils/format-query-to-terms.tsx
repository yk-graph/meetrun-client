/*
  1. パラメータの値(文字列型の数字)を数値型の配列に変換 ※値がない場合はundefined
  2. パラメータの値(数値型が格納された配列)を検索した文字列（ワード）に変換
  3. 全ての検索条件を文字列に変換して、検索条件として表示する文字列にして返却
*/

import { ProgramType } from '@prisma/client'

import { Age, City, Gender, Job, Prefecture } from '@/enums'
import { formatQueryStringsToNumbers } from '@/utils'

type FormatQueryToTermsType = {
  prefectureQuery?: string[] | string | null // 都道府県のクエリパラメーター
  cityQuery?: string[] | string | null // 市区町村のクエリパラメーター
  genderQuery?: string[] | string | null // 性別のクエリパラメーター
  ageQuery?: string[] | string | null // 年齢のクエリパラメーター
  jobQuery?: string[] | string | null // 職業のクエリパラメーター
  programTypeQuery?: string[] | string | null // プログラムの種類のクエリパラメーター
  keywordQuery?: string | null
}

export function formatQueryToTerms({
  prefectureQuery,
  cityQuery,
  genderQuery,
  ageQuery,
  jobQuery,
  programTypeQuery,
  keywordQuery,
}: FormatQueryToTermsType): string {
  const queryPrefectureNumbers = formatQueryStringsToNumbers({ type: 'prefecture', prefectureQuery }) // 都道府県のクエリパラメーターの数値型を格納する配列
  const queryCityNumbers = formatQueryStringsToNumbers({ type: 'city', cityQuery }) // 市区町村のクエリパラメーターの数値型を格納する配列
  const queryGenderNumbers = formatQueryStringsToNumbers({ type: 'gender', genderQuery }) // 性別のクエリパラメーターの数値型を格納する配列
  const queryAgeNumbers = formatQueryStringsToNumbers({ type: 'age', ageQuery }) // 年齢のクエリパラメーターの数値型を格納する配列
  const queryJobNumbers = formatQueryStringsToNumbers({ type: 'job', jobQuery }) // 職業のクエリパラメーターの数値型を格納する配列

  let termPrefectureStrings: string[] = [] // 都道府県のクエリパラメーターから取得した条件を文字列にして格納する配列
  let termCityStrings: string[] = [] // 市区町村のクエリパラメーターから取得した条件を文字列にして格納する配列
  let termGenderStrings: string[] = [] // 性別のクエリパラメーターから取得した条件を文字列にして格納する配列
  let termAgeStrings: string[] = [] // 年齢のクエリパラメーターから取得した条件を文字列にして格納する配列
  let termJobStrings: string[] = [] // 職業のクエリパラメーターから取得した条件を文字列にして格納する配列
  let termProgramTypeStrings: string[] = [] // プログラムの種類のクエリパラメーターから取得した条件を文字列にして格納する配列

  termPrefectureStrings = queryPrefectureNumbers?.map((item) => Prefecture[item]) || []
  termCityStrings = queryCityNumbers?.map((item) => City[item]) || []
  termGenderStrings = queryGenderNumbers?.map((item) => Gender[item]) || []
  termAgeStrings = queryAgeNumbers?.map((item) => Age[item]) || []
  termJobStrings = queryJobNumbers?.map((item) => Job[item]) || []
  termProgramTypeStrings = Array.isArray(programTypeQuery)
    ? programTypeQuery
    : programTypeQuery
    ? [programTypeQuery]
    : []

  return [
    ...termPrefectureStrings,
    ...termCityStrings,
    ...termGenderStrings,
    ...termAgeStrings,
    ...termJobStrings,
    ...termProgramTypeStrings,
    keywordQuery ? `キーワード : ${keywordQuery}` : '',
  ].join(', ')
}
