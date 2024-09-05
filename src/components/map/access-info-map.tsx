'use client'

import { APIProvider, Map, Marker, useMarkerRef } from '@vis.gl/react-google-maps'
import { useEffect } from 'react'

interface AccessInfoMapProps {
  lat: number
  lng: number
}

const AccessInfoMap = ({ lat, lng }: AccessInfoMapProps) => {
  const [markerRef, marker] = useMarkerRef()

  useEffect(() => {
    if (!marker) {
      return
    }
  }, [marker])

  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!}>
      <div className="relative w-full aspect-video shadow-lg mt-4">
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

export default AccessInfoMap
