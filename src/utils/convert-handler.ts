import { ActiveArea } from '@prisma/client'

import { format } from 'date-fns'
import { toZonedTime } from 'date-fns-tz' // Tips: サーバーサイドで取得したUTCの日時を日本時間に変換するときはdate-fns-tzを使う
import { ja } from 'date-fns/locale'

import CityData from '@/data/city.json'
import PrefectureData from '@/data/prefecture.json'
import LineData from '@/data/line.json'
import StationData from '@/data/station.json'

export const convertCityCodeToName = (cityCode: number): string | undefined => {
  return CityData.find((city) => city.code === cityCode)?.name
}

export const convertPrefectureCodeToName = (prefectureCode: number): string | undefined => {
  return PrefectureData.find((prefecture) => prefecture.code === prefectureCode)?.name
}

export const convertCityCodesToActiveAreaData = (cityCodes: number[]): Omit<ActiveArea, 'userId'>[] => {
  return CityData.filter((city) => cityCodes.includes(city.code)).map((data) => ({
    cityCode: data.code,
    prefectureCode: data.prefectureCode,
  }))
}

export const convertActiveAreaToDisplayText = (activeAreas: ActiveArea[]): string => {
  const replaceAreas = Object.values(
    activeAreas.reduce(
      (acc, { prefectureCode, cityCode }) => {
        if (!acc[prefectureCode]) {
          acc[prefectureCode] = { prefectureCode, cityCodes: [] }
        }
        acc[prefectureCode].cityCodes.push(cityCode)

        return acc
      },
      {} as Record<string, { prefectureCode: number; cityCodes: number[] }>,
    ),
  )

  const areaText = replaceAreas
    .map(({ prefectureCode, cityCodes }) => {
      const prefectureName = convertPrefectureCodeToName(prefectureCode)
      const cityNames = cityCodes.map((cityCode) => convertCityCodeToName(cityCode)).join(', ')

      return `${prefectureName} | ${cityNames}`
    })
    .join('\n')

  return areaText
}

// 路線のIDから路線名を取得する関数
export const convertLineCodeToName = (lineCode: number): string | undefined => {
  return LineData.find((line) => line.id === lineCode)?.name
}

// 駅のIDから駅名を取得する関数
export const convertStationCodeToName = (stationCode: number): string | undefined => {
  return StationData.find((station) => station.id === stationCode)?.name
}

export const convertStringToDate = (dateString: string): Date => {
  const year = Number(dateString.slice(0, 4))
  const month = Number(dateString.slice(4, 6)) - 1
  const day = Number(dateString.slice(6, 8))

  return new Date(year, month, day)
}

// Server-Components用の変換関数（サーバー側ではUTCで取得するため、タイムゾーンを考慮して日本時間に変換する）
export const convertUTCtoJST = (date: Date): string => {
  const jstDate = toZonedTime(date, 'Asia/Tokyo')

  return format(jstDate, 'MM/dd HH:mm (E)', { locale: ja })
}

// Client-Components用の変換関数（クライアント側で表示する場合の時刻は日本時間になるため表示形式を日本語に変換する）
export const convertDateToJST = (date: Date, option?: 'short' | 'normal'): string => {
  if (option === 'normal') {
    return format(date, 'MM/dd HH:mm (E)', { locale: ja })
  } else if (option === 'short') {
    return format(date, 'MM/dd(E)', { locale: ja })
  } else {
    return format(date, 'MM/dd HH:mm (E)', { locale: ja })
  }
}

// クエリパラメータを配列に変換する関数
export const convertArrayParams = (params: string | string[] | undefined): string[] | undefined => {
  if (!params) {
    return undefined
  }

  if (typeof params === 'string') {
    return [params]
  }

  return params
}
