'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'

import { CheckboxWithLabel, InputKeyword, SelectWithResetButton } from '@/components/common'
import { CheckboxContainer, FormContainer } from '@/components/container'
import { UserSearchRow } from '@/components/row'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { CITY } from '@/constants'
import { Age, City, Gender, Job, Prefecture } from '@/enums'
import { useUserSearchModal } from '@/stores'
import { UserSearchParams } from '@/types'
import { EnumToValue } from '@/utils'

interface UserSearchFormProps {
  searchParams: UserSearchParams
}

export const UserSearchForm = ({ searchParams }: UserSearchFormProps) => {
  const router = useRouter()
  const { onClose } = useUserSearchModal()
  const form = useForm()

  const [gender, setGender] = useState<string[]>(
    typeof searchParams.gender === 'string'
      ? [searchParams.gender].map((item) => Gender[Number(item)])
      : typeof searchParams.gender === 'undefined'
      ? []
      : searchParams.gender.map((item) => Gender[Number(item)])
  )
  const [age, setAge] = useState<string[]>(
    typeof searchParams.age === 'string'
      ? [searchParams.age].map((item) => Age[Number(item)])
      : typeof searchParams.age === 'undefined'
      ? []
      : searchParams.age.map((item) => Age[Number(item)])
  )
  const [job, setJob] = useState<string[]>(
    typeof searchParams.job === 'string'
      ? [searchParams.job].map((item) => Job[Number(item)])
      : typeof searchParams.job === 'undefined'
      ? []
      : searchParams.job.map((item) => Job[Number(item)])
  )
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
  const [keyword, setKeyword] = useState<UserSearchParams['keyword']>(searchParams.keyword)

  const anableSelectCity = useMemo(() => {
    if (!prefecture) return

    const anableSelectCityItems = CITY.filter(({ prefectureId }) => prefecture.includes(Prefecture[prefectureId]))
    return anableSelectCityItems.map(({ value }) => value)
  }, [prefecture])

  const handleSearch = async () => {
    const queryParams = new URLSearchParams()

    // [Tips] URLSearchParamsを使って並列型のクエリパラメータを設定する方法
    gender.forEach((params) => queryParams.append('gender', Gender[params as keyof typeof Gender].toString()))
    age.forEach((params) => queryParams.append('age', Age[params as keyof typeof Age].toString()))
    job.forEach((params) => queryParams.append('job', Job[params as keyof typeof Job].toString()))
    prefecture && queryParams.append('prefecture', Prefecture[prefecture as keyof typeof Prefecture].toString())
    city.forEach((params) => queryParams.append('city', City[params as keyof typeof City].toString()))
    if (keyword) queryParams.append('keyword', keyword)

    const queryString = queryParams.toString()

    // 検索条件をクエリパラメータにしてURLを変更する　→　ページが再読み込みされて検索結果が表示される
    router.push(`/users?${queryString}`, { scroll: false })
    onClose()
  }

  const handleChangeGender = useCallback(
    (value: string) => {
      setGender((prev) => {
        if (prev.includes(value)) {
          return prev.filter((item) => item !== value)
        } else {
          return [...prev, value]
        }
      })
    },
    [setGender]
  )

  const handleChangeAge = useCallback(
    (value: string) => {
      setAge((prev) => {
        if (prev.includes(value)) {
          return prev.filter((item) => item !== value)
        } else {
          return [...prev, value]
        }
      })
    },
    [setAge]
  )

  const handleChangeJob = useCallback(
    (value: string) => {
      setJob((prev) => {
        if (prev.includes(value)) {
          return prev.filter((item) => item !== value)
        } else {
          return [...prev, value]
        }
      })
    },
    [setJob]
  )

  const handleChangePrefecture = useCallback(
    (value: string) => {
      setPrefecture(value)
    },
    [prefecture, setPrefecture]
  )

  const handleResetPrefecture = useCallback(() => {
    setPrefecture(undefined)
    setPrefKey(+new Date())
    setCity([])
  }, [prefecture, setPrefecture])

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
          <div className="space-y-4 h-full max-h-80 pb-2 overflow-y-scroll">
            {/* 性別絞り込み */}
            <UserSearchRow label="性別">
              <CheckboxContainer>
                {EnumToValue('gender').map((value, index) => (
                  <CheckboxWithLabel
                    key={index}
                    value={value}
                    checked={gender.some((item) => item === value)}
                    handleChangeValue={handleChangeGender}
                  />
                ))}
              </CheckboxContainer>
            </UserSearchRow>

            {/* 年齢絞り込み */}
            <UserSearchRow label="年齢">
              <CheckboxContainer>
                {EnumToValue('age').map((value, index) => (
                  <CheckboxWithLabel
                    key={index}
                    value={value}
                    checked={age.some((item) => item === value)}
                    handleChangeValue={handleChangeAge}
                  />
                ))}
              </CheckboxContainer>
            </UserSearchRow>

            {/* 職業絞り込み */}
            <UserSearchRow label="職業">
              <CheckboxContainer>
                {EnumToValue('job').map((value, index) => (
                  <CheckboxWithLabel
                    key={index}
                    value={value}
                    checked={job.some((item) => item === value)}
                    handleChangeValue={handleChangeJob}
                    spaceSize="lg"
                  />
                ))}
              </CheckboxContainer>
            </UserSearchRow>

            {/* 都道府県絞り込み */}
            <UserSearchRow label="都道府県" alignItems="center">
              <SelectWithResetButton
                defaultValue={prefecture}
                items={EnumToValue('prefecture')}
                prefKey={prefKey}
                handleChangeValue={handleChangePrefecture}
                handleResetValue={handleResetPrefecture}
              />
            </UserSearchRow>

            {/* 市区町村絞り込み */}
            <UserSearchRow label="市区町村">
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
            </UserSearchRow>

            {/* キーワード絞り込み */}
            <UserSearchRow label="キーワード" alignItems="center">
              <InputKeyword
                value={keyword}
                handleChangeValue={setKeyword}
                handleResetValue={() => setKeyword(undefined)}
              />
            </UserSearchRow>
          </div>
        </FormContainer>
      </form>
    </Form>
  )
}
