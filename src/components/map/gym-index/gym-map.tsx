'use client'

import { useState } from 'react'
import { APIProvider, ControlPosition, Map } from '@vis.gl/react-google-maps'

import { GymLocationType } from '@/types'

import { ClusteredMarkers } from './clustered-markers'
import { CustomMapControl } from './map-control'
import { MapHandler } from './map-handler'

interface Props {
  gymLocations: GymLocationType[]
  buttonLabel: string
  prefixHref: string
  fullHeight?: boolean
}

const GymMap = ({ gymLocations, buttonLabel, prefixHref, fullHeight }: Props) => {
  const [selectedPlace, setSelectedPlace] = useState<google.maps.places.PlaceResult | null>(null)

  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!}>
      <Map
        mapId="meetrun-gym-map"
        defaultCenter={{ lat: 35.647129, lng: 139.7019526 }}
        defaultZoom={10}
        // disableDefaultUI // コントロールパネルを非表示にしたい時はコメントアウトを外す
        mapTypeControl={false}
        fullscreenControl={false}
        streetViewControl={false}
        className={`h-[480px] rounded-lg overflow-hidden ${fullHeight && 'h-svh rounded-none'}`}
      >
        {<ClusteredMarkers gymLocations={gymLocations} buttonLabel={buttonLabel} prefixHref={prefixHref} />}
      </Map>

      <CustomMapControl controlPosition={ControlPosition.BOTTOM_CENTER} onPlaceSelect={setSelectedPlace} />

      <MapHandler place={selectedPlace} />
    </APIProvider>
  )
}

export default GymMap
