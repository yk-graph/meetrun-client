'use client'

import { useEffect } from 'react'

import { APIProvider, Map, Marker, useMarkerRef } from '@vis.gl/react-google-maps'

interface Props {
  lat: number
  lng: number
}

const InfoMap = ({ lat, lng }: Props) => {
  const [markerRef, marker] = useMarkerRef()

  useEffect(() => {
    if (!marker) {
      return
    }
  }, [marker])

  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!}>
      <div className="relative h-80 w-full">
        <Map
          className="absolute h-full w-full overflow-hidden rounded-lg"
          defaultCenter={{ lat, lng }}
          defaultZoom={16}
        >
          <Marker ref={markerRef} position={{ lat, lng }} />
        </Map>
      </div>
    </APIProvider>
  )
}

export default InfoMap
