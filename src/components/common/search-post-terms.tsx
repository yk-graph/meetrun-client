'use client'

import { useRouter } from 'next/navigation'

import { CitySelect, PrefectureSelect } from '@/components/common'
import { DateCalendar } from '@/components/input'
import { Button } from '@/components/ui/button'
import { PREFECTURE } from '@/constants'
import { usePostSearchModal } from '@/stores'

const SearchPostTerms = () => {
  const router = useRouter()
  const {
    onClose,
    date,
    setDate,
    selectedPrefecture,
    selectedCity,
    setPrefecture,
    setCity,
    setPrefectureKey,
    setCityKey,
    prefectureKey,
    cityKey,
  } = usePostSearchModal()

  const handleSearch = () => {
    const query = new URLSearchParams()

    if (date) query.set('date', date.toISOString().substring(0, 10))
    if (selectedPrefecture) query.set('pref', selectedPrefecture)
    if (selectedCity) query.set('city', selectedCity)

    router.push(`/?${query.toString()}`)
    onClose()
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
    <div className="flex flex-col gap-y-8 md:gap-y-4">
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 bg-white rounded-md">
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
      </div>

      <div className="flex items-center justify-center gap-x-4">
        <Button className="w-16 font-bold" onClick={handleSearch}>
          検索
        </Button>
        <Button variant={'ghost'} className="w-16 text-slate-500" onClick={handleCancel}>
          クリア
        </Button>
      </div>
    </div>
  )
}

export default SearchPostTerms
