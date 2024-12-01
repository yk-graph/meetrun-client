'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import { Heading } from '@/components/common'
import { PageContainer } from '@/components/container'
import { HeadingRowWithUnderline } from '@/components/row'
import { MainPageContent } from '@/components/template'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PROGRAM_CATEGORY, PROGRAM_TYPE } from '@/constants'
import { GetGymResult } from '@/types'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'
import { RegularProgramSchemaType } from '@/validations'

interface Props {
  gymData: GetGymResult
}

export const ProgramPreviewContent = ({ gymData }: Props) => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const {
    getValues,
    formState: { isValid },
  } = useFormContext<RegularProgramSchemaType>()

  useEffect(() => {
    if (!isValid) {
      alert(`前回から時間が経過したため入力内容が失われました。\n再度入力をお願いします。`)
      router.push(`/programs/new?gymId=${searchParams.get('gymId')}&type=${searchParams.get('type')}`)
    }
  }, [isValid, router, searchParams])

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <MainPageContent
          coverImage="/image/common/fitness-2.jpg"
          title={getValues('title')}
          tagline={`present by\nMeetRun${gymData.name}`}
          headContents={
            <div className="flex gap-x-2">
              <Badge variant={'white'}>{PROGRAM_TYPE[getValues('type')]}</Badge>
              <Badge variant={'white'}>{PROGRAM_CATEGORY[getValues('category')]}</Badge>
            </div>
          }
          bottomContents={
            <Button size={'sm'} variant={'transparent'}>
              エントリー
            </Button>
          }
        />
      }
    >
      {/* プログラムの概要 */}
      <p className="text-center font-bold leading-8 whitespace-pre-wrap">{getValues('description')}</p>

      {/* プログラム提供者情報 */}
      <section>
        <Heading tag="h2" text="プログラム提供者" subText="Program Creator" />
      </section>

      {/* プログラムの内容 */}
      <section>
        <Heading tag="h2" text="プログラム" subText="Program Detail" />
        <div className="space-y-4">
          {/* 参加費 */}
          <HeadingRowWithUnderline title="参加費" content={getValues('programFee')} />

          {/* ジム所在地 */}
          <HeadingRowWithUnderline
            title="ジム所在地"
            content={`${convertPrefectureCodeToName(gymData.prefectureCode)} ${convertCityCodeToName(
              gymData.cityCode
            )}\n${gymData.access}`}
          />
        </div>
      </section>

      {/* 地図情報 */}
      <section>
        <Heading tag="h2" text="ジム所在地" subText="Map" />
        <div className="h-80 w-full bg-slate-300">MAP</div>
      </section>
    </PageContainer>
  )
}
