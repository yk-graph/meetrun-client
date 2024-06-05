'use client'

import { useCallback, useRef, useState } from 'react'
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api'

import { useReverseGeocode } from '@/hooks'
import { useLocation, usePostModal } from '@/stores'
import { MapType } from '@/types/google-map'

const containerStyle = {
  width: '100%',
  height: '280px',
  borderRadius: '8px',
}

const options = {
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: false,
}

const Map = () => {
  const mapRef = useRef<MapType | null>(null)
  const [marker, setMarker] = useState<google.maps.LatLngLiteral | null>(null)

  const { location, setLocation } = useLocation()
  const { setPrefectureId, setCityId, setLat, setLng } = usePostModal()
  const { getAreaCode } = useReverseGeocode()

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!,
  })

  const onLoad = useCallback((map: MapType) => {
    mapRef.current = map
  }, [])

  const onUnmount = useCallback(() => {
    mapRef.current = null
  }, [])

  const handleMapClick = useCallback(async (event: google.maps.MapMouseEvent) => {
    if (!event.latLng || !mapRef.current) return

    const lat = event.latLng.lat()
    const lng = event.latLng.lng()

    setMarker({ lat, lng }) // マーカーを設定
    setLocation({ lat, lng }) // 地図上の中心を表示する緯度経度を設定

    // 逆ジオコーディングを行う処理
    const { prefectureId, cityId } = await getAreaCode({ lat, lng })

    if (!prefectureId || !cityId) {
      alert('都道府県または市区町村が見つかりませんでした。もう一度地図をクリックしてください。')
      return
    }

    setPrefectureId(prefectureId)
    setCityId(cityId)
    setLat(lat)
    setLng(lng)
  }, [])

  const handleMarkerDrag = async (event: google.maps.MapMouseEvent) => {
    if (!event.latLng) return

    const lat = event.latLng.lat()
    const lng = event.latLng.lng()

    setMarker({ lat, lng })
    setLocation({ lat, lng })

    // 逆ジオコーディングを行う処理
    const { prefectureId, cityId } = await getAreaCode({ lat, lng })

    if (!prefectureId || !cityId) {
      alert('都道府県または市区町村が見つかりませんでした。もう一度地図をクリックしてください。')
      return
    }

    setPrefectureId(prefectureId)
    setCityId(cityId)
    setLat(lat)
    setLng(lng)
  }

  return isLoaded && location.lat && location.lng ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={{ lat: location.lat, lng: location.lng }}
      zoom={16}
      onLoad={onLoad}
      onUnmount={onUnmount}
      onClick={handleMapClick}
      options={options}
    >
      {marker && <Marker position={marker} draggable={true} onDragEnd={handleMarkerDrag} />}
    </GoogleMap>
  ) : (
    <></>
  )
}

export default Map
