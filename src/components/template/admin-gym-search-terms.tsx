'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useMemo, useState } from 'react'

import { SquareCheckButton } from '@/components/common'
import { SelectCheckbox, SelectDropdown } from '@/components/input'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SelectOptionType } from '@/types'
import { generateGymIndexQuery } from '@/utils'

import CityData from '@/data/city.json'
import CompanyData from '@/data/company.json'
import LineData from '@/data/line.json'
import PrefectureData from '@/data/prefecture.json'
import StationData from '@/data/station.json'

interface Props {
  staffItems: SelectOptionType[]
}

export const AdminGymSearchTerms = ({ staffItems }: Props) => {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  const prefectureCode = searchParams.get('prefectureCode')
  const cityCodes = searchParams.getAll('cityCodes')
  const companyCode = searchParams.get('companyCode')
  const lineCode = searchParams.get('lineCode')
  const stationCodes = searchParams.getAll('stationCodes')
  const staffId = searchParams.get('staffId')
  const keyword = searchParams.get('keyword')
  const page = searchParams.get('page')

  const [searchMode, setSearchMode] = useState<'area' | 'station'>('station')
  const [selectedPrefecture, setSelectedPrefecture] = useState(prefectureCode)
  const [prefKey, setPrefKey] = useState(+new Date())
  const [selectedCitys, setSelectedCitys] = useState(cityCodes)
  const [selectedCompany, setSelectedCompany] = useState(companyCode)
  const [companyKey, setCompanyKey] = useState(+new Date() + 10)
  const [selectedLine, setSelectedLine] = useState(lineCode)
  const [lineKey, setLineKey] = useState(+new Date() + 20)
  const [selectedStations, setSelectedStations] = useState(stationCodes)
  const [selectedStaffId, setSelectedStaffId] = useState(staffId)
  const [selectedKeyword, setSelectedKeyword] = useState(keyword)
  const [selectedPage, setSelectedPage] = useState(page)
  const [order, setOrder] = useState<'desc' | 'asc'>()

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

  const companyList = useMemo(
    () =>
      CompanyData.filter((company) => company.prefectureCodes.includes(Number(selectedPrefecture))).map((item) => ({
        label: item.name,
        value: item.id.toString(),
      })),
    [selectedPrefecture],
  )

  const lineList = useMemo(
    () =>
      LineData.filter(
        (line) =>
          line.companyCode === Number(selectedCompany) && line.prefectureCodes.includes(Number(selectedPrefecture)),
      ).map((item) => ({
        label: item.name,
        value: item.id.toString(),
      })),
    [selectedCompany, selectedPrefecture],
  )

  const stationList = useMemo(
    () =>
      StationData.filter((station) => station.lineCode === Number(selectedLine)).map((item) => ({
        label: item.name,
        value: item.id.toString(),
      })),
    [selectedLine],
  )

  const handleChangeMode = () => {
    setSearchMode((prev) => {
      setSelectedPrefecture('') // エリアが変更された場合は、都道府県の選択状態をリセットする
      setPrefKey(+new Date())
      setSelectedCitys([]) // 都道府県が変更された場合は、市区町村の選択状態をリセットする
      setSelectedCompany('') // 都道府県が変更された場合は、鉄道会社の選択状態をリセットする
      setCompanyKey(+new Date() + 10)
      setSelectedLine('') // 都道府県が変更された場合は、路線の選択状態をリセットする
      setLineKey(+new Date() + 20)
      setSelectedStations([]) // 都道府県が変更された場合は、駅の選択状態をリセットする

      return prev === 'area' ? 'station' : 'area'
    })
  }

  const handleChangePrefecture = (value: string) => {
    setSelectedPrefecture((prev) => {
      // 選択された都道府県が前回と同じ場合は何もしない
      if (prev === value) return ''

      setSelectedCitys([]) // 都道府県が変更された場合は、市区町村の選択状態をリセットする
      setSelectedCompany('') // 都道府県が変更された場合は、鉄道会社の選択状態をリセットする
      setCompanyKey(+new Date() + 10)
      setSelectedLine('') // 都道府県が変更された場合は、路線の選択状態をリセットする
      setLineKey(+new Date() + 20)
      setSelectedStations([]) // 都道府県が変更された場合は、駅の選択状態をリセットする
      return value
    })
  }

  const handleChangeCity = (value: string) => {
    // 現在保持している市区町村の配列の中に選択された市区町村が含まれている場合は、その市区町村を削除する
    setSelectedCitys((prev) => {
      if (prev.includes(value)) {
        return prev.filter((code) => code !== value)
      }
      // そうでない場合は、選択された市区町村を追加する
      return [...prev, value]
    })
  }

  const handleChangeCompany = (value: string) => {
    setSelectedCompany((prev) => {
      if (prev === value) return ''

      setSelectedLine('') // 鉄道会社が変更された場合は、路線の選択状態をリセットする
      setLineKey(+new Date() + 20)
      setSelectedStations([]) // 鉄道会社が変更された場合は、駅の選択状態をリセットする
      return value
    })
  }

  const hancleChangeLine = (value: string) => {
    setSelectedLine((prev) => {
      if (prev === value) return ''

      setSelectedStations([]) // 鉄道会社が変更された場合は、駅の選択状態をリセットする
      return value
    })
  }

  const handleChangeStation = (value: string) => {
    setSelectedStations((prev) => {
      if (prev.includes(value)) {
        return prev.filter((code) => code !== value)
      }

      return [...prev, value]
    })
  }

  const handleChangeStaff = useCallback((value: string) => {
    setSelectedStaffId((prev) => {
      if (prev === value) return ''
      return value
    })
  }, [])

  const handleSearch = () => {
    const query = generateGymIndexQuery({
      prefectureCode: selectedPrefecture || undefined,
      cityCodes: selectedCitys,
      lineCode: selectedLine || undefined,
      stationCodes: selectedStations,
      staffId: selectedStaffId || undefined,
      keyword: selectedKeyword || undefined,
      page: selectedPage || undefined,
      order: order || undefined,
    })

    router.push(`${pathname}?${query}`)
  }

  const hancleReset = () => {
    setSelectedPrefecture('')
    setPrefKey(+new Date())
    setSelectedCitys([])
    setSelectedCompany('')
    setCompanyKey(+new Date() + 10)
    setSelectedLine('')
    setLineKey(+new Date() + 20)
    setSelectedStations([])
    setSelectedStaffId('')
    setSelectedKeyword('')
    setSelectedPage('')

    router.push(pathname)
  }

  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex items-start gap-x-4">
        {/* mode */}
        <div className="w-40 flex gap-x-2">
          <SquareCheckButton
            label="エリア"
            checked={searchMode === 'area'}
            onChange={handleChangeMode}
            className="h-10 w-20"
          />
          <SquareCheckButton
            label="路線"
            checked={searchMode === 'station'}
            onChange={handleChangeMode}
            className="h-10 w-20"
          />
        </div>

        {/* 都道府県 */}
        <SelectDropdown
          items={prefectureList}
          placeholder="都道府県"
          defaultValue={selectedPrefecture || ''}
          key={prefKey}
          handleChange={handleChangePrefecture}
        />

        {searchMode === 'station' && (
          <>
            {/* 鉄道会社 */}
            <SelectDropdown
              items={companyList}
              placeholder="鉄道会社"
              defaultValue={selectedCompany || ''}
              key={companyKey}
              handleChange={handleChangeCompany}
            />
            {/* 路線 */}
            <SelectDropdown
              items={lineList}
              placeholder="路線"
              defaultValue={selectedLine || ''}
              key={lineKey}
              handleChange={hancleChangeLine}
            />
          </>
        )}
      </div>

      <div className="h-fit max-h-32 overflow-y-auto">
        {searchMode === 'station' ? (
          // 駅のチェックボックスUI
          <SelectCheckbox
            items={stationList}
            selectedValue={selectedStations}
            handleChange={handleChangeStation}
            minmax={160}
          />
        ) : (
          // 市区町村のチェックボックスUI
          <SelectCheckbox items={cityList} selectedValue={selectedCitys} handleChange={handleChangeCity} minmax={160} />
        )}
      </div>

      <div className="flex gap-x-4">
        <SelectDropdown
          items={staffItems}
          placeholder="ジム運営者"
          width={40}
          defaultValue={selectedStaffId || ''}
          handleChange={handleChangeStaff}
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
        <Button onClick={hancleReset} variant={'ghost'}>
          リセット
        </Button>
      </div>
    </div>
  )
}
