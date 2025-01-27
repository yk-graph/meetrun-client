'use client'

import { APIProvider, Map, MapMouseEvent, Marker } from '@vis.gl/react-google-maps'
import { useCallback, useState } from 'react'
import { useFormContext } from 'react-hook-form'

import { ImageInput, SelectInput, TextareaInput, TextInput } from '@/components/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { useSelectList } from '@/hooks'
import { GymSchemaType } from '@/validations'

import { StaffInputForm } from './staff-input-form'
import { StationInputForm } from './station-input-form'
import { GridContainer } from '@/components/container'

export const CreateGymForm = () => {
  const form = useFormContext<GymSchemaType>()
  const { displayPrefectureList, displayCityList } = useSelectList()
  const [stationCount, setStationCount] = useState(1)

  console.log(form.watch())
  console.log(form.formState.errors)
  // 駅の入力値を検知する
  const watchedStations = form.watch('stations')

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
    setStationCount((prev) => prev + 1)
  }

  const handleRemoveStation = (index: number) => {
    setStationCount((prev) => prev - 1)
    form.setValue(
      'stations',
      watchedStations.filter((_, i) => i !== index),
    )
  }

  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-sm text-slate-500 font-bold border-b border-slate-300">ジム基本情報</h2>
        {/* ジム名 */}
        <TextInput
          name="name"
          label="ジム名"
          description="10文字以内で入力してください *ユーザー画面の表示は「MeetRun + ジム名」になります"
        />

        {/* ジムのPR文章 */}
        <TextareaInput
          name="tagline"
          label="ジムのPR文章"
          description="120文字以内でジムのPR文章を入力してください *改行はそのまま反映されます"
        />

        {/* ジムの画像 */}
        <GridContainer minmax={480} gap={4}>
          <ImageInput name="imageFile" label="ジムの画像" description="5MB以下 JPEGまたはPNG画像" />
        </GridContainer>

        {/* エリア情報 */}
        <div className="flex items-center gap-x-4">
          <SelectInput
            name="prefectureCode"
            label="都道府県"
            items={displayPrefectureList}
            description="ジムの所在地の都道府県を選択してください"
          />
          <SelectInput
            name="cityCode"
            label="市区町村"
            items={displayCityList(form.getValues('prefectureCode'))}
            description="ジムの所在地の市区町村を選択してください"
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
            {Array.from({ length: stationCount }).map((_, index) => (
              <StationInputForm key={index} count={index} handleRemove={handleRemoveStation} />
            ))}
          </div>
        </div>

        {/* アクセス情報 */}
        <TextareaInput
          name="access"
          label="アクセス情報"
          description="120文字以内でジムまでのアクセス情報や集合場所の公園名などを入力してください *改行はそのまま反映されます"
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
        <h2 className="text-sm text-slate-500 font-bold border-b border-slate-300">SEO情報</h2>
        {/* SEOタイトル */}
        <TextInput name="metaTitle" label="SEOタイトル" description="40文字以内で入力してください" />

        {/* SEOディスクリプション */}
        <TextInput name="metaDescription" label="SEOディスクリプション" description="80文字以内で入力してください" />
      </section>

      <section className="space-y-4">
        <h2 className="text-sm text-slate-500 font-bold border-b border-slate-300">ジムスタッフ情報</h2>
        {/* ジムスタッフ */}
        <div className="space-y-2">
          <div className="flex items-center gap-x-4">
            <Label className="text-sm">ジムスタッフ</Label>
            <p className="text-xs">*1名以上選択してください</p>
          </div>
          <StaffInputForm />
        </div>
      </section>
    </div>
  )
}
