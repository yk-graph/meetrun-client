'use client'

import { APIProvider, Map, MapMouseEvent, Marker } from '@vis.gl/react-google-maps'
import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { useFormContext } from 'react-hook-form'

import { AdminFormHeader } from '@/components/common'
import { GridContainer } from '@/components/container'
import { ImageInput, SelectInput, TextareaInput, TextInput } from '@/components/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { useSelectList } from '@/hooks'
import { GymSchemaType } from '@/validations'

import { StaffInputForm } from './staff-input-form'
import { StationInputForm } from './station-input-form'

interface Props {
  type: 'create' | 'update'
}

export const GymForm = ({ type }: Props) => {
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

  const handleClickMap = useCallback(
    (event: MapMouseEvent) => {
      if (!event.detail.latLng) {
        return null
      }

      const { lat, lng } = event.detail.latLng
      form.setValue('lat', lat)
      form.setValue('lng', lng)
    },
    [form],
  )

  const handleMarkerDrag = useCallback(
    (event: google.maps.MapMouseEvent) => {
      if (!event.latLng) {
        return null
      }

      const { lat, lng } = event.latLng.toJSON()
      form.setValue('lat', lat)
      form.setValue('lng', lng)
    },
    [form],
  )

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
        <TextInput
          name="name"
          label="ジム名"
          placeholder="恵比寿"
          description="10文字以内で入力してください *ユーザー画面の表示は「MeetRun + ジム名」になります"
        />

        {/* ジムのPR文章 */}
        <TextareaInput
          name="tagline"
          label="ジムのPR文章"
          placeholder="ランニングを楽しむためのジムです"
          description="120文字以内でジムのPR文章を入力してください *改行はそのまま反映されます"
        />

        {/* エリア情報 */}
        <div className="flex items-center gap-x-4">
          <SelectInput
            name="prefectureCode"
            label="都道府県"
            placeholder="都道府県"
            items={displayPrefectureList}
            description="ジムの所在地の都道府県を選択してください"
            defaultValues={form.getValues('prefectureCode')}
          />
          <SelectInput
            name="cityCode"
            label="市区町村"
            placeholder="市区町村"
            items={displayCityList(form.getValues('prefectureCode'))}
            description="ジムの所在地の市区町村を選択してください"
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
          description="120文字以内でジム情報を入力してください *改行はそのまま反映されます"
        />

        {/* ジムの所在地情報 */}
        <div className="space-y-2">
          <Label className="text-sm">ジムの所在地情報</Label>
          <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!}>
            <div className="relative h-96 w-full">
              <Map
                className="absolute h-full w-full overflow-hidden rounded-lg"
                defaultCenter={{ lat: form.getValues('lat'), lng: form.getValues('lng') }}
                defaultZoom={16}
                onClick={handleClickMap}
              >
                <Marker
                  position={{ lat: form.getValues('lat'), lng: form.getValues('lng') }}
                  draggable={true}
                  onDragEnd={handleMarkerDrag}
                />
              </Map>
            </div>
          </APIProvider>
        </div>
      </section>

      <section className="space-y-4">
        <AdminFormHeader
          title="ジム画像"
          subText="テンプレの画像 もしくは オリジナルの画像のいずれかを選択してください"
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
        <AdminFormHeader title="SEO情報" />
        {/* SEOタイトル */}
        <TextInput name="metaTitle" label="SEOタイトル" description="40文字以内で入力してください" />

        {/* SEOディスクリプション */}
        <TextInput name="metaDescription" label="SEOディスクリプション" description="80文字以内で入力してください" />
      </section>
    </div>
  )
}
