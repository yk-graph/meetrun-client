'use client'

import { SearchUserBox } from '@/components/users'
import { FirstViewTemplate } from '@/components/template'

const FirstViewSection = () => {
  return (
    <>
      <FirstViewTemplate imageUrl="/images/common/users-main.jpg">
        <div className="w-auto flex flex-col items-center space-y-4 z-10">
          <h2 className="text-xl font-bold text-white tracking-wider">メンバーを見つける</h2>
          <SearchUserBox />
        </div>
      </FirstViewTemplate>
    </>
  )
}

export default FirstViewSection
