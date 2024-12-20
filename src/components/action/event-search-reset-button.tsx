'use client'

import { useEventSearch } from '@/stores'

export const EventSeatchResetButton = () => {
  const { setWhen, setDate, setCityCode, setCategory } = useEventSearch()

  const handleClickReset = () => {
    setWhen(undefined)
    setDate(undefined)
    setCityCode(undefined)
    setCategory(undefined)
  }

  return (
    <button className="text-white text-xs" onClick={handleClickReset}>
      条件クリア
    </button>
  )
}
