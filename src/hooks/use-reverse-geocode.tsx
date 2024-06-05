/*
  逆ジオコーディングを行うカスタムフック
*/

import { CITY, PREFECTURE } from '@/constants'

interface ReverseGeocodeType {
  prefectureName: string | undefined
  cityName: string | undefined
  prefectureId: number | undefined
  cityId: number | undefined
}

const useReverseGeocode = () => {
  // lat, lngから都道府県コードと市区町村コードを取得する
  const getAreaCode = async ({ lat, lng }: { lat: number; lng: number }): Promise<ReverseGeocodeType> => {
    const geocoder = new window.google.maps.Geocoder()

    const result: Promise<ReverseGeocodeType> = new Promise((resolve, reject) => {
      geocoder.geocode({ location: { lat, lng }, language: 'ja' }, (results, status) => {
        if (status === 'OK' && results) {
          // [Tips] 逆ジオコーディングの結果はresultsに格納され、results[0]に最も近い結果が格納される -> results[0].address_componentsに住所情報が格納され、配列の最後から数えて3番目に都道府県、4番目に市区町村が格納されている
          const prefecture = results[0].address_components.at(-3)?.long_name
          const city = results[0].address_components.at(-4)?.long_name

          resolve({
            prefectureName: prefecture,
            cityName: city,
            prefectureId: PREFECTURE.find((item) => item.name === prefecture)?.id,
            cityId: CITY.find((item) => item.name === city)?.id,
          })
        } else {
          reject({
            prefectureName: undefined,
            cityName: undefined,
            prefectureId: undefined,
            cityId: undefined,
          })
        }
      })
    })

    return result
  }

  return {
    getAreaCode,
  }
}

export default useReverseGeocode
