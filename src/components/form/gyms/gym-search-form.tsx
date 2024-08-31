'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'

import { CheckboxWithLabel, InputKeyword, SelectWithResetButton } from '@/components/common'
import { CheckboxContainer, FormContainer } from '@/components/container'
import { TermSearchRow } from '@/components/row'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { CITY } from '@/constants'
import { City, Prefecture } from '@/enums'
import { useTermSearchModal } from '@/stores'
import { GymSearchParams } from '@/types'
import { EnumToValue } from '@/utils'

interface GymSearchFormProps {
  searchParams: GymSearchParams
}

export const GymSearchForm = ({ searchParams }: GymSearchFormProps) => {
  const router = useRouter()
  const { onClose } = useTermSearchModal()
  const form = useForm()

  const [prefecture, setPrefecture] = useState<string | undefined>(
    searchParams.prefecture ? Prefecture[Number(searchParams.prefecture)] : undefined
  )
  const [prefKey, setPrefKey] = useState(+new Date()) // [Tips] セレクトボックスを初期状態に戻す方法 | 都道府県のセレクトボックスをリセットするためのキー
  const [city, setCity] = useState<string[]>(
    typeof searchParams.city === 'string'
      ? [searchParams.city].map((item) => City[Number(item)])
      : typeof searchParams.city === 'undefined'
      ? []
      : searchParams.city.map((item) => City[Number(item)])
  )
  const [keyword, setKeyword] = useState<GymSearchParams['keyword']>(searchParams.keyword)

  const anableSelectCity = useMemo(() => {
    if (!prefecture) return

    const anableSelectCityItems = CITY.filter(({ prefectureId }) => prefecture.includes(Prefecture[prefectureId]))
    return anableSelectCityItems.map(({ value }) => value)
  }, [prefecture])

  const handleSearch = async () => {
    const queryParams = new URLSearchParams()

    // [Tips] URLSearchParamsを使って並列型のクエリパラメータを設定する方法
    prefecture && queryParams.append('prefecture', Prefecture[prefecture as keyof typeof Prefecture].toString())
    city.forEach((params) => queryParams.append('city', City[params as keyof typeof City].toString()))
    if (keyword) queryParams.append('keyword', keyword)

    const queryString = queryParams.toString()

    // 検索条件をクエリパラメータにしてURLを変更する　→　ページが再読み込みされて検索結果が表示される
    router.push(`/gyms?${queryString}`, { scroll: false })
    onClose()
  }

  const handleChangePrefecture = useCallback(
    (value: string) => {
      setPrefecture(value)
    },
    [setPrefecture]
  )

  const handleResetPrefecture = useCallback(() => {
    setPrefecture(undefined)
    setPrefKey(+new Date())
    setCity([])
  }, [setPrefecture])

  const handleChangeCity = useCallback(
    (value: string) => {
      setCity((prev) => {
        if (prev.includes(value)) {
          return prev.filter((item) => item !== value)
        } else {
          return [...prev, value]
        }
      })
    },
    [setCity]
  )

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
          <div className="space-y-4 h-full max-h-96 p-2 overflow-y-scroll">
            {/* 都道府県絞り込み */}
            <TermSearchRow label="都道府県" alignItems="center">
              <SelectWithResetButton
                defaultValue={prefecture}
                items={EnumToValue('prefecture')}
                prefKey={prefKey}
                handleChangeValue={handleChangePrefecture}
                handleResetValue={handleResetPrefecture}
              />
            </TermSearchRow>

            {/* 市区町村絞り込み */}
            <TermSearchRow label="市区町村">
              {anableSelectCity && (
                <CheckboxContainer>
                  {anableSelectCity.map((value, index) => (
                    <CheckboxWithLabel
                      key={index}
                      value={value}
                      checked={city.some((item) => item === value)}
                      handleChangeValue={handleChangeCity}
                      spaceSize="lg"
                    />
                  ))}
                </CheckboxContainer>
              )}
            </TermSearchRow>

            {/* キーワード絞り込み */}
            <TermSearchRow label="キーワード" alignItems="center">
              <InputKeyword
                value={keyword}
                handleChangeValue={setKeyword}
                handleResetValue={() => setKeyword(undefined)}
              />
            </TermSearchRow>
          </div>
        </FormContainer>
      </form>
    </Form>
  )
}
