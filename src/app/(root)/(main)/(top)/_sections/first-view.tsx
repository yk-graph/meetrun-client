'use client'

import { SearchPostBox } from '@/components/post'
import { FirstViewTemplate } from '@/components/template'

const FirstViewSection = () => {
  return (
    <>
      <FirstViewTemplate imageUrl="/images/common/top-main.jpg">
        <div className="w-auto flex flex-col items-center space-y-4 z-10">
          <h2 className="text-xl font-bold text-white tracking-wider">一緒に運動できる人を見つけよう！</h2>
          <SearchPostBox />
        </div>
      </FirstViewTemplate>
    </>
  )
}

export default FirstViewSection
