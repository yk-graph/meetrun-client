'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { DateCalendar } from '@/components/input'
import { FirstViewTemplate } from '@/components/template'
import { PREFECTURE } from '@/constants'

import { CitySelect, PrefectureSelect } from '@/components/common'
import { Button } from '@/components/ui/button'

const FirstViewSection = () => {
  const router = useRouter()
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [selectedPrefecture, setPrefecture] = useState<string | undefined>(undefined)
  const [prefectureKey, setPrefectureKey] = useState(+new Date()) // [Tips] Shadcnでselectの初期状態にする時に必要 ex) https://github.com/shadcn-ui/ui/discussions/638
  const [selectedCity, setCity] = useState<string | undefined>(undefined)
  const [cityKey, setCityKey] = useState(+new Date() + 1000) // [Tips] prefectureKeyと同じ値にすると初期値が変わらないので違う値(+1000)をセット

  const handleSearch = () => {
    const query = new URLSearchParams()

    if (date) query.set('date', date.toISOString().substring(0, 10))
    if (selectedPrefecture) query.set('pref', selectedPrefecture)
    if (selectedCity) query.set('city', selectedCity)

    router.push(`/?${query.toString()}`)
  }

  const handleCancel = () => {
    setDate(undefined)
    setPrefecture(undefined)
    setCity(undefined)
    setPrefectureKey(+new Date())
    setCityKey(+new Date())
    router.push('/')
  }

  return (
    <>
      <FirstViewTemplate imageUrl="/images/common/top-main.jpg">
        <div className="w-auto flex flex-col items-center space-y-4 z-10">
          <h2 className="text-xl font-bold text-white tracking-wider">一緒に運動できる人を見つけよう！</h2>
          <div className="h-12 hidden md:flex items-center justify-center gap-x-4 px-2 bg-white rounded-md ">
            {/* 日程選択 */}
            <DateCalendar date={date} setDate={setDate} />

            {/* 都道府県選択 */}
            <PrefectureSelect
              selectBoxKey={prefectureKey}
              setCity={setCity}
              setCityKey={setCityKey}
              items={PREFECTURE}
              value={selectedPrefecture}
              setValue={setPrefecture}
            />

            {/* 市区町村選択 */}
            <CitySelect
              selectBoxKey={cityKey}
              prefectureId={selectedPrefecture}
              value={selectedCity}
              setValue={setCity}
              disabled={selectedPrefecture === undefined}
            />

            <Button variant={'ghost'} className="w-16 font-bold" onClick={handleSearch}>
              検索
            </Button>
          </div>
          <p className="text-sm text-white cursor-pointer" onClick={handleCancel}>
            条件をクリア
          </p>
        </div>
      </FirstViewTemplate>
    </>
  )
}

export default FirstViewSection
