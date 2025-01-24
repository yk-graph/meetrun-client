'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useMemo, useState } from 'react'
import qs from 'query-string'

import { SelectCheckbox } from '@/components/checkbox'
import { SelectDropdown } from '@/components/select'
import { SelectOptionType } from '@/types'

import CityData from '../../../../../../data/city.json'
import PrefectureData from '../../../../../../data/prefecture.json'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface Props {
  staffItems: SelectOptionType[]
  programItems: SelectOptionType[]
}

const GymSearchTerms = ({ staffItems, programItems }: Props) => {
  const searchParams = useSearchParams()
  const router = useRouter()

  const prefectureCode = searchParams.get('prefectureCode')
  const cityCodes = searchParams.getAll('cityCodes')
  const programId = searchParams.get('programId')
  const staffId = searchParams.get('staffId')
  const keyword = searchParams.get('keyword')
  const page = searchParams.get('page')

  const [selectedPrefecture, setSelectedPrefecture] = useState(prefectureCode)
  const [selectedCityCodes, setSelectedCityCodes] = useState(cityCodes)
  const [selectedStaffId, setSelectedStaffId] = useState(staffId)
  const [selectedProgramId, setSelectedProgramId] = useState(programId)
  const [selectedKeyword, setSelectedKeyword] = useState(keyword)
  const [selectedPage, setSelectedPage] = useState(page)

  const prefectureList = useMemo(
    () =>
      PrefectureData.map((prefecture) => ({
        label: prefecture.name,
        value: prefecture.code,
      })),
    [],
  )

  const cityList = useMemo(
    () =>
      CityData.filter((city) => city.prefectureCode === selectedPrefecture).map((item) => ({
        label: item.name,
        value: item.code,
      })),
    [selectedPrefecture],
  )

  const handleChangePrefecture = useCallback((value: string) => {
    setSelectedPrefecture((prev) => {
      // 選択された都道府県が前回と同じ場合は何もしない
      if (prev === value) return ''

      setSelectedCityCodes([]) // 都道府県が変更された場合は、市区町村の選択状態をリセットする
      return value
    })
  }, [])

  const handleChangeCity = useCallback((value: string) => {
    // 現在保持している市区町村の配列の中に選択された市区町村が含まれている場合は、その市区町村を削除する
    setSelectedCityCodes((prev) => {
      if (prev.includes(value)) {
        return prev.filter((code) => code !== value)
      }

      // そうでない場合は、選択された市区町村を追加する
      return [...prev, value]
    })
  }, [])

  const handleChangeStaff = useCallback((value: string) => {
    setSelectedStaffId((prev) => {
      if (prev === value) return ''
      return value
    })
  }, [])

  const handleChangeProgram = useCallback((value: string) => {
    setSelectedProgramId((prev) => {
      if (prev === value) return ''
      return value
    })
  }, [])

  const handleSearch = () => {
    const query = qs.stringify({
      prefectureCode: selectedPrefecture,
      cityCodes: selectedCityCodes,
      staffId: selectedStaffId,
      programId: selectedProgramId,
      keyword: selectedKeyword,
      page: selectedPage,
    })

    router.push(`/admin/gyms?${query}`)
  }

  const hancleClear = () => {
    setSelectedPrefecture('')
    setSelectedCityCodes([])
    setSelectedStaffId('')
    setSelectedProgramId('')
    setSelectedKeyword('')

    router.push('/admin/gyms')
  }

  return (
    <>
      <div className="flex items-start gap-x-8">
        <SelectDropdown
          items={prefectureList}
          placeholder="都道府県を選択"
          defaultValue={selectedPrefecture || ''}
          handleChange={handleChangePrefecture}
        />
        <div className="max-h-40 flex-1 mt-2 overflow-auto">
          <SelectCheckbox items={cityList} selectedValue={selectedCityCodes} handleChange={handleChangeCity} />
        </div>
      </div>

      <div className="flex gap-x-4">
        <SelectDropdown
          items={staffItems}
          placeholder="ジム運営者を選択"
          width={48}
          defaultValue={selectedStaffId || ''}
          handleChange={handleChangeStaff}
        />
        <SelectDropdown
          items={programItems}
          placeholder="プログラムを選択"
          width={80}
          defaultValue={selectedProgramId || ''}
          handleChange={handleChangeProgram}
        />
        <div className="flex-1">
          <Input
            value={selectedKeyword || ''}
            onChange={(e) => setSelectedKeyword(e.target.value)}
            placeholder="キーワードを入力"
          />
        </div>
      </div>

      <div className="flex justify-center gap-x-4">
        <Button onClick={handleSearch}>この条件で絞り込み</Button>
        <Button onClick={hancleClear} variant={'ghost'}>
          クリア
        </Button>
      </div>
    </>
  )
}

export default GymSearchTerms
