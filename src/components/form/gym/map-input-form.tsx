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

export const MapInputForm = ({ defaultLat = 35.681236, defaultLng = 139.7673068 }: Props) => {
  const form = useFormContext<GymSchemaType>()
  const [searchAddress, setSearchAddress] = useState('')
  const [position, setPosition] = useState({ lat: defaultLat, lng: defaultLng })
  const [center, setCenter] = useState({ lat: defaultLat, lng: defaultLng })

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

  const handleCenterChanged = useCallback((event: MapCameraChangedEvent) => {
    const { center } = event.detail
    if (!center) return
    setCenter({ lat: center.lat, lng: center.lng })
  }, [])

  return (
    <div className="space-y-4">
      {/* 住所検索フォーム */}
      <div className="space-y-2">
        <Label className="text-sm">住所検索</Label>
        <div className="flex items-center gap-x-2">
          <Input
            value={searchAddress}
            onChange={(e) => setSearchAddress(e.target.value)}
            placeholder="住所を入力"
            className="w-80"
          />
          {/* Tips: ボタン押下するとzodのバリデーションが発火してエラー箇所まで移動してしまうのを防ぐために type={'reset'} を指定して挙動を抑える */}
          <Button onClick={handleSearch} type={'reset'}>
            検索
          </Button>
        </div>
      </div>

      {/* Google Map */}
      <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!}>
        <div className="relative h-96 w-full">
          <Map
            className="absolute h-full w-full overflow-hidden rounded-lg"
            center={center}
            defaultZoom={16}
            onClick={handleClickMap}
            gestureHandling={'greedy'}
            onCenterChanged={handleCenterChanged}
          >
            <Marker position={position} draggable={true} onDragEnd={handleMarkerDrag} />
          </Map>
        </div>
      </APIProvider>
    </div>
  )
}
