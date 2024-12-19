'use client'

import { APIProvider, Map } from '@vis.gl/react-google-maps'

import { GymLocationType } from '@/types'
import { ClusteredMarkers } from './clustered-markers'

interface Props {
  gymLocations: GymLocationType[]
  buttonLabel: string
  prefixHref: string
}

const GymMap = ({ gymLocations, buttonLabel, prefixHref }: Props) => {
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
        className="h-[480px] rounded-lg overflow-hidden"
      >
        {<ClusteredMarkers gymLocations={gymLocations} buttonLabel={buttonLabel} prefixHref={prefixHref} />}
      </Map>
    </APIProvider>
  )
}

export default GymMap
