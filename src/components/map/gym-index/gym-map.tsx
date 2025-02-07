'use client'

import { useState } from 'react'

import { APIProvider, ControlPosition, Map } from '@vis.gl/react-google-maps'

import { GymLocation } from '@/types'

import { ClusteredMarkers } from './clustered-markers'
import { CustomMapControl } from './map-control'
import { MapHandler } from './map-handler'

interface Props {
  gymLocations: GymLocation[]
  buttonLabel: string
  prefixHref: string
}

const GymMap = ({ gymLocations, buttonLabel, prefixHref }: Props) => {
  const [selectedPlace, setSelectedPlace] = useState<google.maps.places.PlaceResult | null>(null)

  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!}>
      <Map
        mapId="meetrun-gym-map"
        defaultCenter={{ lat: 35.6846011, lng: 139.7532541 }} // 皇居の座標
        defaultZoom={12}
        // disableDefaultUI // コントロールパネルを非表示にしたい時はコメントアウトを外す
        mapTypeControl={false}
        fullscreenControl={false}
        streetViewControl={false}
        className="h-svh overflow-hidden"
      >
        {<ClusteredMarkers gymLocations={gymLocations} buttonLabel={buttonLabel} prefixHref={prefixHref} />}
      </Map>

      <CustomMapControl controlPosition={ControlPosition.BOTTOM_CENTER} onPlaceSelect={setSelectedPlace} />

      <MapHandler place={selectedPlace} />
    </APIProvider>
  )
}

export default GymMap
