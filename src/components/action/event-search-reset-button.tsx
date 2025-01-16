'use client'

import { useEventSearch } from '@/stores'

export const EventSearchResetButton = () => {
  const { reset } = useEventSearch()

  return (
    <button className="text-white text-xs" onClick={() => reset()}>
      条件クリア
    </button>
  )
}
