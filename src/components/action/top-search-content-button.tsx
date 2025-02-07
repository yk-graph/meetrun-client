'use client'

import { useContentSearchModal } from '@/stores'

export const TopSearchContentButton = () => {
  const { onOpen } = useContentSearchModal()

  return (
    <div className="flex flex-col sm:flex-row items-center border border-white rounded-md">
      <div className="flex flex-col justify-center items-center text-sm text-white text-center py-2 px-1 sm:py-1 sm:px-8">
        <p>全世界1万ヶ所にて1,000プログラム提供中</p>
        <p>参加メンバー1,000名突破</p>
      </div>
      <button
        onClick={onOpen}
        className="w-full sm:w-32 bg-white text-sm font-hPro6 py-2 sm:py-4 rounded-b-md sm:rounded-b-none sm:rounded-r-md"
      >
        参加する
      </button>
    </div>
  )
}
