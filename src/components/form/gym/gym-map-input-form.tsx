'use client'

import { APIProvider, Map, MapCameraChangedEvent, MapMouseEvent, Marker } from '@vis.gl/react-google-maps'
import { useCallback, useState } from 'react'
import { useFormContext } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { GymSchemaType } from '@/validations'

interface Props {
  defaultLat?: number
  defaultLng?: number
}

export const GymMapInputForm = ({ defaultLat = 35.681236, defaultLng = 139.7673068 }: Props) => {
  const form = useFormContext<GymSchemaType>()
  const defaultLocation = form.getValues('location') || ''

  const [searchAddress, setSearchAddress] = useState(defaultLocation)
  const [position, setPosition] = useState({ lat: defaultLat, lng: defaultLng })
  const [center, setCenter] = useState({ lat: defaultLat, lng: defaultLng })

  // 入力された値を監視
  const errorMessage = form.formState.errors.location?.message

  // 入力フォームに文字が入力されたらsearchAddressプロパティとlocationプロパティに値をセット
  const handleChangeValue = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setSearchAddress(event.target.value)
      form.setValue('location', event.target.value, {
        shouldValidate: true,
        shouldDirty: true,
      })
      form.trigger('location')
    },
    [form],
  )

  // 位置情報の更新とフォームへの反映
  const updatePosition = useCallback(
    (lat: number, lng: number) => {
      setPosition({ lat, lng })
      setCenter({ lat, lng })
      form.setValue('lat', lat)
      form.setValue('lng', lng)
    },
    [form],
  )

  // 住所検索の処理
  const handleSearch = useCallback(async () => {
    if (!searchAddress) return

    const geocoder = new google.maps.Geocoder()

    try {
      const response = await geocoder.geocode({
        address: searchAddress,
      })

      if (response.results.length > 0) {
        const location = response.results[0].geometry.location
        const lat = location.lat()
        const lng = location.lng()
        updatePosition(lat, lng)
      }
    } catch (error) {
      console.error('Geocoding failed:', error)
    }
  }, [searchAddress, updatePosition])

  // マップクリック時の処理
  const handleClickMap = useCallback(
    (event: MapMouseEvent) => {
      if (!event.detail.latLng) return
      const { lat, lng } = event.detail.latLng
      updatePosition(lat, lng)
    },
    [updatePosition],
  )

  // マーカードラッグ終了時の処理
  const handleMarkerDrag = useCallback(
    (event: google.maps.MapMouseEvent) => {
      const latLng = (event as google.maps.MapMouseEvent).latLng
      if (!latLng) return
      const { lat, lng } = latLng.toJSON()
      updatePosition(lat, lng)
    },
    [updatePosition],
  )

  // マップ中心変更時の処理
  const handleCenterChanged = useCallback((event: MapCameraChangedEvent) => {
    const { center } = event.detail
    if (!center) return
    setCenter({ lat: center.lat, lng: center.lng })
  }, [])

  return (
    <div className="space-y-4">
      {/* 住所検索フォーム + ロケーション情報入力 */}
      <div className="space-y-2">
        <Label className="text-sm">ロケーション情報</Label>
        <div className="flex items-center gap-x-2">
          <Input value={searchAddress} onChange={handleChangeValue} placeholder="公園名を入力" className="w-80" />
          <Button type={'reset'} onClick={handleSearch}>
            検索
          </Button>
        </div>
        {errorMessage && <p className="text-sm text-red-500 mt-1">{errorMessage}</p>}
      </div>

      {/* Google Map */}
      <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!}>
        <div className="relative h-96 w-full">
          <Map
            className="absolute h-full w-full overflow-hidden rounded-lg"
            center={center}
            defaultZoom={16}
            onClick={handleClickMap}
            onCenterChanged={handleCenterChanged}
          >
            <Marker position={position} draggable={true} onDragEnd={handleMarkerDrag} />
          </Map>
        </div>
      </APIProvider>
    </div>
  )
}
