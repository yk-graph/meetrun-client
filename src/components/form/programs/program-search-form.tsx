'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import { CheckboxWithLabel, InputKeyword } from '@/components/common'
import { CheckboxContainer, FormContainer } from '@/components/container'
import { TermSearchRow } from '@/components/row'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { MultipleSelector, Option } from '@/components/ui/multiple-selector'
import { City, Prefecture } from '@/enums'
import { useTermSearchModal } from '@/stores'
import { ProgramSearchParams } from '@/types'
import { useSelectOption } from '@/hooks'

interface ProgramSearchFormProps {
  preferctureQueryOptions: Option[]
  cityQueryOptions: Option[]
  tagQueryOptions: Option[]
  tagOptions: Option[]
}

export const ProgramSearchForm = ({
  preferctureQueryOptions,
  cityQueryOptions,
  tagQueryOptions,
  tagOptions,
}: ProgramSearchFormProps) => {
  const router = useRouter()
  const { onClose } = useTermSearchModal()
  const form = useForm()
  const { getCityOptions, getPrefectureOptions } = useSelectOption()

  const [prefecture, setPrefecture] = useState<Option[]>(preferctureQueryOptions)
  const [city, setCity] = useState<Option[]>(cityQueryOptions)
  const [tag, setTag] = useState<Option[]>(tagQueryOptions)
  // const [keyword, setKeyword] = useState<ProgramSearchParams['keyword']>(searchParams.keyword)

  const handleSearch = async () => {
    const queryParams = new URLSearchParams()

    // [Tips] URLSearchParamsを使って並列型のクエリパラメータを設定する方法
    // prefecture.forEach((params) =>
    //   queryParams.append('prefecture', Prefecture[params as keyof typeof Prefecture].toString())
    // )
    // city.forEach((params) => queryParams.append('city', City[params as keyof typeof City].toString()))
    // if (keyword) queryParams.append('keyword', keyword)

    // const queryString = queryParams.toString()

    // 検索条件をクエリパラメータにしてURLを変更する　→　ページが再読み込みされて検索結果が表示される
    // router.push(`?${queryString}`, { scroll: false })
    onClose()
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSearch)}>
        <FormContainer
          title="条件を絞り込む"
          description="絞り込みたい条件を選択してください"
          footer={
            <div className="flex gap-4">
              <Button variant={'secondary'} type={'reset'} onClick={onClose}>
                キャンセル
              </Button>
              <Button type="submit">絞り込む</Button>
            </div>
          }
        >
          <div className="space-y-4 h-full max-h-80 p-2 pb-10 overflow-y-scroll">
            {/* 都道府県絞り込み */}
            <TermSearchRow label="都道府県" alignItems="center">
              <MultipleSelector
                options={getPrefectureOptions()}
                emptyIndicator={<p className="text-center leading-10 text-slate-300">該当なし</p>}
                selected={prefecture}
                setSelected={setPrefecture}
                onChange={(options) => setPrefecture(options)}
              />
            </TermSearchRow>

            {/* 市区町村絞り込み */}
            <TermSearchRow label="市区町村" alignItems="center">
              <MultipleSelector
                options={getCityOptions(prefecture.map((item) => parseInt(item.value)))}
                emptyIndicator={<p className="text-center leading-10 text-slate-300">該当なし</p>}
                selected={city}
                setSelected={setCity}
                onChange={(options) => setCity(options)}
              />
            </TermSearchRow>

            {/* キーワード絞り込み */}
            {/* <TermSearchRow label="キーワード" alignItems="center">
              <InputKeyword value={keyword} handleChangeValue={setKeyword} handleResetValue={() => setKeyword('')} />
            </TermSearchRow> */}
          </div>
        </FormContainer>
      </form>
    </Form>
  )
}
