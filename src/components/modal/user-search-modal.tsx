'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'

import { ModalBaseContainer, ModalContentContainer } from '@/components/container'
import { SelectCheckbox, SelectDropdown } from '@/components/input'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAreaList, useSelectList } from '@/hooks'
import { useUserSearchModal } from '@/stores'
import { generateUserIndexQuery } from '@/utils'

import PrefectureData from '@/data/prefecture.json'
import CityData from '@/data/city.json'

const Buttons = ({ handleSearch, handleReset }: { handleSearch: () => void; handleReset: () => void }) => {
  return (
    <div className="flex justify-between gap-x-4 w-full">
      <Button size={'sm'} variant={'ghost'} className="w-full" onClick={handleReset}>
        リセット
      </Button>
      <Button size={'sm'} className="w-full" onClick={handleSearch}>
        絞り込む
      </Button>
    </div>
  )
}

export const UserSearchModal = () => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { isOpen, onClose } = useUserSearchModal()

  // queryParams
  const prefectureCode = searchParams.get('prefectureCode') || undefined
  const cityCode = searchParams.get('cityCode') || undefined
  const keyword = searchParams.get('keyword') || undefined

  // state
  const [selectedPrefecture, setSelectedPrefecture] = useState(prefectureCode)
  const [prefectureKey, setPrefectureKey] = useState(+new Date())
  const [selectedCity, setSelectedCity] = useState(cityCode)
  const [cityKey, setCityKey] = useState(+new Date() + 10)
  const [selectedKeyword, setSelectedKeyword] = useState(keyword)

  const prefectureList = PrefectureData.map((prefecture) => ({
    label: prefecture.name,
    value: prefecture.code.toString(),
  }))

  const cityList = useMemo(
    () =>
      CityData.filter((city) => city.prefectureCode.toString() === selectedPrefecture).map((item) => ({
        label: item.name,
        value: item.code.toString(),
      })),
    [selectedPrefecture],
  )

  const handleChangePrefecture = (value: string) => {
    setSelectedPrefecture((prev) => {
      if (prev === value) return undefined

      setSelectedCity(undefined) // 都道府県が変更された場合は、市区町村の選択状態をリセットする
      setCityKey(+new Date() + 10)
      return value
    })
  }

  const handleChangeCity = (value: string) => {
    setSelectedCity((prev) => {
      if (prev === value) return undefined

      return value
    })
  }

  const handleSearch = () => {
    const query = generateUserIndexQuery({
      prefectureCode: selectedPrefecture,
      cityCode: selectedCity,
      keyword: selectedKeyword,
    })

    router.push(`/users?${query}`)
    onClose()
  }

  const handleReset = () => {
    setSelectedPrefecture(undefined)
    setPrefectureKey(+new Date())
    setSelectedCity(undefined)
    setCityKey(+new Date() + 10)
    setSelectedKeyword(undefined)
  }

  return (
    <ModalBaseContainer isOpen={isOpen} onClose={onClose}>
      <ModalContentContainer
        title="メンバーを絞り込む"
        footerContents={<Buttons handleSearch={handleSearch} handleReset={handleReset} />}
      >
        <div className="flex flex-col gap-y-8">
          {/* 都道府県 */}
          <div className="flex items-center gap-x-2">
            <Label className="w-24">都道府県</Label>
            <div className="flex-1">
              <SelectDropdown
                key={prefectureKey}
                items={prefectureList}
                placeholder="都道府県"
                width={'full'}
                defaultValue={selectedPrefecture}
                handleChange={handleChangePrefecture}
              />
            </div>
          </div>

          {/* 市区町村 */}
          <div className="flex items-center gap-x-2">
            <Label className="w-24">市区町村</Label>
            <div className="flex-1 -mt-1">
              <SelectDropdown
                key={cityKey}
                items={cityList}
                placeholder="市区町村"
                width={'full'}
                defaultValue={selectedCity}
                handleChange={handleChangeCity}
              />
            </div>
          </div>

          {/* キーワード */}
          <div className="flex items-center gap-x-2">
            <Label className="w-24">キーワード</Label>
            <div className="flex-1">
              <Input
                value={selectedKeyword}
                onChange={(e) => setSelectedKeyword(e.target.value)}
                placeholder="キーワードを入力"
                defaultValue={selectedKeyword || ''}
              />
            </div>
          </div>
        </div>
      </ModalContentContainer>
    </ModalBaseContainer>
  )
}
