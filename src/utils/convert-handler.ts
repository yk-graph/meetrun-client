import { ActiveArea } from '@prisma/client'

import CityData from '../../data/city.json'
import PrefectureData from '../../data/prefecture.json'

export const convertCityCodeToName = (cityCode: string): string | undefined => {
  return CityData.find((city) => city.code === cityCode)?.name
}

export const convertPrefectureCodeToName = (prefectureCode: string): string | undefined => {
  return PrefectureData.find((prefecture) => prefecture.code === prefectureCode)?.name
}

export const convertCityCodesToActiveAreaData = (cityCodes: string[]): Omit<ActiveArea, 'userId'>[] => {
  return CityData.filter((city) => cityCodes.includes(city.code)).map((data) => ({
    cityCode: data.code,
    prefectureCode: data.prefectureCode,
  }))
}

export const convertStringToDate = (dateString: string): Date => {
  const year = Number(dateString.slice(0, 4))
  const month = Number(dateString.slice(4, 6)) - 1
  const day = Number(dateString.slice(6, 8))

  return new Date(year, month, day)
}
