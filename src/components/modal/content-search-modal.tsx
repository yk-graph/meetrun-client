'use client'

import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'

import { ModalBaseContainer, ModalContentContainer } from '@/components/container'
import { SelectDropdown } from '@/components/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { useSelectList } from '@/hooks'
import { useContentSearchModal } from '@/stores'
import { generateContentIndexQuery } from '@/utils'

import CompanyData from '@/data/company.json'
import LineData from '@/data/line.json'
import StationData from '@/data/station.json'

const Buttons = ({
  handleSearch,
  handleReset,
  isDisabled,
}: {
  handleSearch: () => void
  handleReset: () => void
  isDisabled: boolean
}) => {
  return (
    <div className="flex justify-between gap-x-4 w-full">
      <Button size={'sm'} variant={'ghost'} className="w-full" onClick={handleReset}>
        リセット
      </Button>
      <Button size={'sm'} className="w-full" disabled={isDisabled} onClick={handleSearch}>
        探す
      </Button>
    </div>
  )
}

export const ContentSearchModal = () => {
  const router = useRouter()
  const { isOpen, onClose } = useContentSearchModal()
  const { displayPrefectureList, displayCategoryList } = useSelectList()

  // state
  const [selectedPrefecture, setSelectedPrefecture] = useState<string>()
  const [prefectureKey, setPrefectureKey] = useState(+new Date())
  const [selectedCompany, setSelectedCompany] = useState<string>()
  const [companyKey, setCompanyKey] = useState(+new Date() + 10)
  const [selectedLine, setSelectedLine] = useState<string>()
  const [lineKey, setLineKey] = useState(+new Date() + 20)
  const [selectedStation, setSelectedStation] = useState<string>()
  const [stationKey, setStationKey] = useState(+new Date() + 30)
  const [selectedCategory, setSelectedCategory] = useState<string>()
  const [categoryKey, setCategoryKey] = useState(+new Date() + 40)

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

  const handleChangePrefecture = (value: string) => {
    setSelectedPrefecture((prev) => {
      if (prev === value) return undefined

      setSelectedCompany(undefined) // 都道府県が変更された場合は、鉄道会社の選択状態をリセットする
      setCompanyKey(+new Date() + 10)
      setSelectedLine(undefined) // 都道府県が変更された場合は、路線の選択状態をリセットする
      setLineKey(+new Date() + 20)
      setSelectedStation(undefined) // 鉄道会社が変更された場合は、駅の選択状態をリセットする
      setStationKey(+new Date() + 30)
      return value
    })
  }

  const handleChangeCompany = (value: string) => {
    setSelectedCompany((prev) => {
      if (prev === value) return undefined

      setSelectedLine('') // 鉄道会社が変更された場合は、路線の選択状態をリセットする
      setLineKey(+new Date() + 20)
      setSelectedStation(undefined) // 鉄道会社が変更された場合は、駅の選択状態をリセットする
      setStationKey(+new Date() + 30)
      return value
    })
  }

  const hancleChangeLine = (value: string) => {
    setSelectedLine((prev) => {
      if (prev === value) return undefined

      setSelectedStation(undefined) // 鉄道会社が変更された場合は、駅の選択状態をリセットする
      setStationKey(+new Date() + 30)
      return value
    })
  }

  const hancleChangeStation = (value: string) => {
    setSelectedStation((prev) => {
      if (prev === value) return undefined

      return value
    })
  }

  const hancleChangeCategory = (value: string) => {
    setSelectedCategory((prev) => {
      if (prev === value) return undefined

      return value
    })
  }

  const handleSearch = () => {
    const query = generateContentIndexQuery({
      companyCode: selectedCompany,
      lineCode: selectedLine,
      stationCode: selectedStation,
      category: selectedCategory,
    })

    router.push(`/contents?${query}`)
    onClose()
  }

  const handleReset = () => {
    setSelectedCompany(undefined) // 都道府県が変更された場合は、鉄道会社の選択状態をリセットする
    setPrefectureKey(+new Date())
    setCompanyKey(+new Date() + 10)
    setSelectedLine(undefined) // 都道府県が変更された場合は、路線の選択状態をリセットする
    setLineKey(+new Date() + 20)
    setSelectedStation(undefined) // 鉄道会社が変更された場合は、駅の選択状態をリセットする
    setStationKey(+new Date() + 30)
    setSelectedCategory(undefined)
    setCategoryKey(+new Date() + 40)
  }

  const isDisabled = useMemo(() => {
    return !selectedPrefecture || !selectedCompany || !selectedLine || !selectedStation
  }, [selectedPrefecture, selectedCompany, selectedLine, selectedStation])

  return (
    <ModalBaseContainer isOpen={isOpen} onClose={onClose}>
      <ModalContentContainer
        title="プログラムを探す"
        footerContents={<Buttons handleSearch={handleSearch} handleReset={handleReset} isDisabled={isDisabled} />}
      >
        <div className="flex flex-col gap-y-4">
          {/* エリア */}
          <div className="flex items-center gap-x-2">
            <Label className="w-24">エリア</Label>
            <div className="flex-1">
              <SelectDropdown
                key={prefectureKey}
                items={displayPrefectureList}
                placeholder="都道府県"
                width={'full'}
                defaultValue={selectedPrefecture}
                handleChange={handleChangePrefecture}
              />
            </div>
          </div>

          {/* 鉄道会社 */}
          <div className="flex items-center gap-x-2">
            <Label className="w-24">鉄道会社</Label>
            <div className="flex-1">
              <SelectDropdown
                items={companyList}
                placeholder="鉄道会社"
                width={'full'}
                defaultValue={selectedCompany}
                key={companyKey}
                handleChange={handleChangeCompany}
              />
            </div>
          </div>

          {/* 路線 */}
          <div className="flex items-center gap-x-2">
            <Label className="w-24">路線</Label>
            <div className="flex-1">
              <SelectDropdown
                items={lineList}
                placeholder="路線"
                defaultValue={selectedLine}
                width={'full'}
                key={lineKey}
                handleChange={hancleChangeLine}
              />
            </div>
          </div>

          {/* 最寄り駅 */}
          <div className="flex items-center gap-x-2">
            <Label className="w-24">最寄り駅</Label>
            <div className="flex-1">
              <SelectDropdown
                items={stationList}
                placeholder="最寄り駅"
                defaultValue={selectedStation}
                width={'full'}
                key={stationKey}
                handleChange={hancleChangeStation}
              />
            </div>
          </div>

          {/* カテゴリー */}
          <div className="flex items-center gap-x-2">
            <Label className="w-24">カテゴリー</Label>
            <div className="flex-1">
              <SelectDropdown
                items={displayCategoryList}
                placeholder="カテゴリー"
                defaultValue={selectedCategory}
                width={'full'}
                key={categoryKey}
                handleChange={hancleChangeCategory}
              />
            </div>
          </div>
        </div>
      </ModalContentContainer>
    </ModalBaseContainer>
  )
}
