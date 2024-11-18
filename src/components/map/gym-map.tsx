'use client'

import { APIProvider, Map } from '@vis.gl/react-google-maps'

import { GymLocationType } from '@/types'

import { MarkerClustererManager } from './marker-clusterer-manager'

interface Props {
  gymLocations: GymLocationType[]
}

const GymMap = ({ gymLocations }: Props) => {
  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!}>
      <div className="relative h-full w-full">
        <Map
          className="absolute h-full w-full overflow-hidden rounded-lg"
          defaultCenter={{ lat: 35.6467145, lng: 139.7100818 }}
          defaultZoom={10}
        >
          <MarkerClustererManager gymLocations={gymLocations} />
        </Map>
      </div>
    </APIProvider>
  )
}

export default GymMap
