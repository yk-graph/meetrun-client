'use client'

import { useCallback, useRef } from 'react'
import { GoogleMap, Marker, OverlayView, useJsApiLoader } from '@react-google-maps/api'

import { Loading } from '@/components/common'
import { useDateTime } from '@/hooks'
import { MapType, Post } from '@/types'

interface MapSectionProps {
  post: Post
}

const containerStyle = {
  width: '100%',
  height: '100%',
}

const mapOptions = {
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: false,
}

const MapSection = ({ post }: MapSectionProps) => {
  const mapRef = useRef<MapType | null>(null)
  const { exchangeJaDate } = useDateTime()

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

  return (
    <div className="my-10 absolute left-0 h-[400px] w-screen bg-slate-100">
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={{ lat: post.lat, lng: post.lng }}
          zoom={16}
          onLoad={onLoad}
          onUnmount={onUnmount}
          options={mapOptions}
        >
          <Marker key={post.id} position={{ lat: post.lat, lng: post.lng }} />
          <OverlayView
            position={{ lat: post.lat, lng: post.lng }}
            mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
            getPixelPositionOffset={() => ({ x: -80, y: -72 })}
          >
            <div className="absolute z-50 flex justify-center items-center w-40 h-8 bg-white rounded-md shadow-xl">
              <p className="text-base	 font-bold">{exchangeJaDate({ date: post.startDate })}~ スタート!</p>
            </div>
          </OverlayView>
        </GoogleMap>
      ) : (
        <Loading />
      )}
    </div>
  )
}

export default MapSection
