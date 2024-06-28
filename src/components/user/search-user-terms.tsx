'use client'

import { useCallback, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

import { Button } from '@/components/ui/button'
import { UserCheckbox, UserKeywordSearch, UserSelectbox } from '@/components/user'
import { AGE, CITY, GENDER, JOB, PREFECTURE } from '@/constants'
import { useUserSearchModal } from '@/stores'

type Item = { id: number; name: string }

const SearchUserTerms = () => {
  const { onClose } = useUserSearchModal()
  const router = useRouter()
  const searchParams = useSearchParams()

  const initialPrefectures = () => {
    const prefIds = searchParams.getAll('prefecture').map(Number)
    const prefectures = PREFECTURE.filter((list) => prefIds.includes(list.id)).map((pref) => ({
      id: pref.id,
      name: pref.name,
    }))

    return prefectures
  }

  const initialCities = () => {
    const cityIds = searchParams.getAll('city').map(Number)
    const cities = CITY.filter((list) => cityIds.includes(list.id)).map((city) => ({
      id: city.id,
      name: city.name,
    }))

    return cities
  }

  const [gender, setGender] = useState<number[]>(searchParams.getAll('gender').map(Number))
  const [age, setAge] = useState<number[]>(searchParams.getAll('age').map(Number))
  const [job, setJob] = useState<number[]>(searchParams.getAll('job').map(Number))
  const [selectedPref, setSelectedPref] = useState<Item[]>(initialPrefectures() || [])
  const [selectedCity, setSelectedCity] = useState<Item[]>(initialCities() || [])
  const [keyword, setKeyword] = useState<string>(searchParams.get('keyword') || '')

  const getCities = useCallback(
    (selectedPrefecture: Item[]) => {
      const selectedPrefId = selectedPrefecture.map((pref) => pref.id)
      const cities = CITY.filter((city) => selectedPrefId.includes(city.prefectureId)).map((city) => ({
        id: city.id,
        name: city.name,
      }))

      return cities
    },
    [selectedPref]
  )

  const handleSearch = async () => {
    const queryParams = new URLSearchParams()

    // [Tips] URLSearchParamsを使って並列型のクエリパラメータを設定する方法
    gender.forEach((params) => queryParams.append('gender', params.toString()))
    age.forEach((params) => queryParams.append('age', params.toString()))
    job.forEach((params) => queryParams.append('job', params.toString()))
    selectedPref.forEach((params) => queryParams.append('prefecture', params.id.toString()))
    selectedCity.forEach((params) => queryParams.append('city', params.id.toString()))
    if (keyword) queryParams.append('keyword', keyword)

    const queryString = queryParams.toString()

    // 検索条件をクエリパラメータにしてURLを変更する　→　ページが再読み込みされて検索結果が表示される
    router.push(`/users?${queryString}`, { scroll: false })
    onClose()
  }

  const handleReset = () => {
    setGender([])
    setAge([])
    setJob([])
    setSelectedPref([])
    setSelectedCity([])
    setKeyword('')
  }

  return (
    <div className="flex flex-col gap-y-8 md:gap-y-4">
      <h2 className="text-xl font-bold text-center">条件を絞り込む</h2>
      <div className="flex flex-col p-4 gap-y-4">
        <UserCheckbox head="性別" dislayItems={GENDER} items={gender} setItems={setGender} />
        <UserCheckbox head="年齢" dislayItems={AGE} items={age} setItems={setAge} />
        <UserCheckbox head="職業" dislayItems={JOB} items={job} setItems={setJob} />

        <UserSelectbox
          head="都道府県"
          placeholder="都道府県を選択してください"
          items={PREFECTURE}
          selected={selectedPref}
          setSelected={setSelectedPref}
        />

        {selectedPref.length > 0 && (
          <UserSelectbox
            head="市区町村"
            placeholder="市区町村を選択してください"
            items={getCities(selectedPref)}
            selected={selectedCity}
            setSelected={setSelectedCity}
          />
        )}

        <UserKeywordSearch head="キーワード" input={keyword} setInput={setKeyword} />
      </div>

      <div className="flex items-center justify-center gap-x-4">
        <Button className="w-16 font-bold" onClick={handleSearch}>
          検索
        </Button>
        <Button variant={'ghost'} className="w-16 text-slate-500" onClick={handleReset}>
          クリア
        </Button>
      </div>
    </div>
  )
}

export default SearchUserTerms
