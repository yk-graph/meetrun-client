'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useFormContext } from 'react-hook-form'

import { AdminFormHeader } from '@/components/common'
import { GridContainer } from '@/components/container'
import { ImageInput, SelectInput, TextareaInput, TextInput } from '@/components/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { useSelectList } from '@/hooks'
import { GymSchemaType } from '@/validations'

import { MapInputForm } from './map-input-form'
import { StaffInputForm } from './staff-input-form'
import { StationInputForm } from './station-input-form'
import { RecommendInputForm } from './recommend-input-form'

export const GymForm = ({ type }: { type: 'create' | 'update' }) => {
  const form = useFormContext<GymSchemaType>()
  const { displayPrefectureList, displayCityList } = useSelectList()
  const [addImage, setAddImage] = useState(type === 'update') // 画像追加ボタンの表示制御

  // 駅の入力値を検知する
  const watchedStations = form.watch('stations')

  useEffect(() => {
    if (watchedStations.length === 0) {
      form.setValue('stations', [{ companyCode: '', lineCode: '', stationCode: '' }], {
        shouldValidate: true,
        shouldDirty: true,
      })
    }
  }, [form, watchedStations])

  const handleAddStation = () => {
    form.setValue('stations', [...watchedStations, { companyCode: '', lineCode: '', stationCode: '' }], {
      shouldValidate: true,
      shouldDirty: true,
    })
  }

  const handleRemoveStation = (index: number) => {
    form.setValue(
      'stations',
      watchedStations.filter((_, i) => i !== index),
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

  console.log("form.watch('recommends') >>>>>>>>>>>>>>.", form.watch('recommends'))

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
        <AdminFormHeader title="スタッフ情報" subText="必ず1名以上を選択 *複数選択可" />
        {/* ジムスタッフ */}
        <div className="space-y-2">
          <Label className="text-sm">ジムスタッフ</Label>
          <StaffInputForm />
        </div>
      </section>

      <section className="space-y-4">
        <AdminFormHeader title="ジム情報" subText="すべての項目は入力必須です" />
        {/* ジム名 */}
        <TextInput name="name" label="ジム名" placeholder="恵比寿" />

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
            {form.getValues('stations').map((station, index) => (
              <StationInputForm key={index} station={station} count={index} handleRemove={handleRemoveStation} />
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
        <MapInputForm defaultLat={form.getValues('lat')} defaultLng={form.getValues('lng')} />
      </section>

      <section className="space-y-4">
        <AdminFormHeader
          title="ジム画像"
          subText="画像ファイルが大きすぎると登録できないので圧縮ツールなどでサイズを調整してください"
        />

        {/* 既存の画像URL *更新のみ */}
        {type === 'update' && (
          <GridContainer minmax={480} gap={4}>
            <Button variant={'outline'} type="reset" onClick={() => setAddImage((prev) => !prev)}>
              {addImage ? '現在の画像から変更する' : '画像を変更せずに登録されている画像を使う'}
            </Button>
            <div className="relative aspect-video bg-slate-50 rounded-md overflow-hidden">
              <Image
                src={form.getValues('currentImageUrl')!}
                alt="プログラム画像"
                fill
                sizes="100%"
                priority={true}
                className="absolute object-cover"
              />
            </div>
          </GridContainer>
        )}
        {/* ジムの画像 */}
        {(type === 'create' || !addImage) && (
          <GridContainer minmax={480} gap={4}>
            <ImageInput name="imageFile" label="ジムの画像" description="5MB以下 JPEGまたはPNG画像" />
          </GridContainer>
        )}
      </section>

      <section className="space-y-4">
        <AdminFormHeader title="ジムPR情報" subText="登録する場合は【画像】【タイトル】は必須で入力してください" />
        <Badge onClick={handleAddRecommend}>+PR情報を追加</Badge>
        {/* PR情報 */}
        {form.getValues('recommends') &&
          form
            .getValues('recommends')
            .map((recommend, index) => (
              <RecommendInputForm
                key={index}
                recommend={recommend}
                count={index}
                handleRemove={handleRemoveRecommend}
              />
            ))}
      </section>

      <section className="space-y-4">
        <AdminFormHeader title="SEO情報" />
        {/* SEOタイトル */}
        <TextInput name="metaTitle" label="SEOタイトル" description="40文字以内で入力してください" />

        {/* SEOディスクリプション */}
        <TextInput name="metaDescription" label="SEOディスクリプション" description="80文字以内で入力してください" />
      </section>
    </div>
  )
}
