'use client'

import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import { AdminH2Heading } from '@/components/common'
import { SelectInput, TextareaInput, TextInput } from '@/components/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { useSelectList } from '@/hooks'
import { GymSchemaType } from '@/validations'

import { GymImageInputForm } from './gym-image-input-form'
import { GymMapInputForm } from './gym-map-input-form'
import { GymRecommendInputForm } from './gym-recommend-input-form'
import { GymStaffInputForm } from './gym-staff-input-form'
import { GymStationInputForm } from './gym-station-input-form'
import { GridContainer } from '@/components/container'

export const GymForm = ({ type }: { type: 'create' | 'update' }) => {
  const form = useFormContext<GymSchemaType>()
  const { displayPrefectureList, displayCityList } = useSelectList()

  const watchStations = form.watch('stations') || []
  const watchRecommend = form.watch('recommends') || []

  useEffect(() => {
    if (watchStations.length === 0) {
      form.setValue('stations', [{ companyCode: '', lineCode: '', stationCode: '' }], {
        shouldValidate: true,
        shouldDirty: true,
      })
    }
  }, [form, watchStations.length])

  const handleAddStation = () => {
    form.setValue('stations', [...watchStations, { companyCode: '', lineCode: '', stationCode: '' }], {
      shouldValidate: true,
      shouldDirty: true,
    })
  }

  const handleRemoveStation = (index: number) => {
    form.setValue(
      'stations',
      watchStations.filter((_, i) => i !== index),
      {
        shouldValidate: true,
        shouldDirty: true,
      },
    )
  }

  const handleAddRecommend = () => {
    const recommendCount = form.getValues('recommends')?.length

    if (!recommendCount) {
      form.setValue('recommends', [{ title: '', body: '' }], {
        shouldValidate: true,
        shouldDirty: true,
      })
    } else {
      form.setValue('recommends', [...form.getValues('recommends'), { title: '', body: '' }], {
        shouldValidate: true,
        shouldDirty: true,
      })
    }
  }

  const handleRemoveRecommend = (index: number) => {
    form.setValue(
      'recommends',
      form.getValues('recommends').filter((_, i) => i !== index),
      {
        shouldValidate: true,
        shouldDirty: true,
      },
    )
  }

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <AdminH2Heading title="スタッフ情報" subText="必ず1名以上を選択 *複数選択可" />
        {/* ジムスタッフ */}
        <div className="space-y-2">
          <Label className="text-sm">ジムスタッフ</Label>
          <GymStaffInputForm />
        </div>
      </section>

      <section className="space-y-4">
        <AdminH2Heading title="ジム情報" subText="すべての項目は入力必須です" />
        {/* ジム名 */}
        <TextInput name="name" label="ジム名" placeholder="MeetRun恵比寿" description="15文字以内" />

        {/* ジムのサブタイトル */}
        <TextareaInput
          name="subName"
          label="ジムのサブタイトル"
          placeholder="公園の自然を存分に味わう"
          rows={2}
          description="改行はそのまま反映されます"
        />

        {/* ジムのPR文章 */}
        <TextareaInput
          name="tagline"
          label="ジムのPR文章"
          placeholder="ランニングを楽しむためのジムです"
          description="改行はそのまま反映されます"
        />

        {/* エリア情報 */}
        <div className="flex items-center gap-x-4">
          <SelectInput
            name="prefectureCode"
            label="都道府県"
            placeholder="都道府県"
            items={displayPrefectureList}
            defaultValues={form.getValues('prefectureCode')}
          />
          <SelectInput
            name="cityCode"
            label="市区町村"
            placeholder="市区町村"
            items={displayCityList(form.watch('prefectureCode'))}
            defaultValues={form.getValues('cityCode')}
          />
        </div>

        {/* 最寄り駅 */}
        <div className="space-y-2">
          <div className="flex items-center gap-x-4">
            <Label className="text-sm">最寄り駅</Label>
            <p className="text-xs">*都道府県名を選択してから入力</p>
            <Badge onClick={handleAddStation}>+駅を追加</Badge>
          </div>
          <div className="space-y-4">
            {watchStations.map((station, index) => (
              <GymStationInputForm key={index} station={station} count={index} handleRemove={handleRemoveStation} />
            ))}
          </div>
        </div>

        {/* ジム情報 */}
        <TextareaInput
          name="info"
          label="ジム情報"
          placeholder="ジムまでのアクセス, 近隣の施設情報, ジムの特徴など"
          description="改行はそのまま反映されます"
        />

        <GridContainer minmax={320} gap={4}>
          {/* 公園の情報 *リンク */}
          <TextInput name="locatinLink" label="公園の情報" description="公園情報のリンクURL *任意" />

          {/* SNSリンク *リンク */}
          <TextInput name="snsLink" label="SNSリンク" description="SNSのリンクURL *任意" />

          {/* 外部リンク *リンク */}
          <TextInput name="externalLink" label="外部リンク" description="その他リンクURL（SNSでも可） *任意" />
        </GridContainer>

        {/* ロケーション情報 */}
        <GymMapInputForm defaultLat={form.getValues('lat')} defaultLng={form.getValues('lng')} />
      </section>

      <section className="space-y-4">
        <AdminH2Heading
          title="ジム画像"
          subText="画像ファイルが大きすぎると登録できないので圧縮ツールなどでサイズを調整してください"
        />
        <GymImageInputForm type={type} />
      </section>

      <section className="space-y-4">
        <AdminH2Heading title="ジムPR情報" subText="登録する場合は【画像】は必須で入力してください" />
        <Badge onClick={handleAddRecommend}>+PR情報を追加</Badge>
        {/* PR情報 */}
        {watchRecommend &&
          watchRecommend.map((recommend, index) => (
            <GymRecommendInputForm
              key={index}
              recommend={recommend}
              count={index}
              type={type}
              handleRemove={handleRemoveRecommend}
            />
          ))}
      </section>

      <section className="space-y-4">
        <AdminH2Heading title="SEO情報" />
        {/* SEOタイトル */}
        <TextInput name="metaTitle" label="SEOタイトル" description="40文字以内で入力してください" />

        {/* SEOディスクリプション */}
        <TextInput name="metaDescription" label="SEOディスクリプション" description="80文字以内で入力してください" />
      </section>
    </div>
  )
}
