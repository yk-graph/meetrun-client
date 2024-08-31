import { CITY, PREFECTURE } from '@/constants'

export const useSelectOption = () => {
  function getPrefectureOptions() {
    return PREFECTURE.map((item) => ({
      value: item.id.toString(),
      label: item.value,
    }))
  }

  function getCityOptions(prefectureId: number[]) {
    const cityOptions = CITY.filter((item) => prefectureId.includes(item.prefectureId))
    return cityOptions.map((item) => ({
      value: item.id.toString(),
      label: item.value,
    }))
  }

  return {
    getPrefectureOptions,
    getCityOptions,
  }
}
