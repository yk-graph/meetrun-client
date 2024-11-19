'use client'

import { APIProvider, Map } from '@vis.gl/react-google-maps'

import { GymLocationType } from '@/types'
import { ClusteredMarkers } from './clustered-markers'

interface Props {
  gymLocations: GymLocationType[]
}

const GymMap = ({ gymLocations }: Props) => {
  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!}>
      <Map
        mapId={process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!}
        defaultCenter={{ lat: 35.647129, lng: 139.7019526 }}
        defaultZoom={10}
        gestureHandling={'greedy'} // 地図のズームやパンを許可するOptionの設定
        disableDefaultUI
        className="h-[480px] rounded-md overflow-hidden"
      >
        {<ClusteredMarkers gymLocations={gymLocations} />}
      </Map>
    </APIProvider>
  )
}

export default GymMap
