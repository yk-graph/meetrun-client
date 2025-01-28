import Image from 'next/image'
import { useCallback } from 'react'

import type { Marker } from '@googlemaps/markerclusterer'
import { AdvancedMarker } from '@vis.gl/react-google-maps'

import { GymLocation } from '@/types'

export type Props = {
  gymLocation: GymLocation
  onClick: (gymLocation: GymLocation) => void
  setMarkerRef: (marker: Marker | null, key: string) => void
}

export const GymMarker = ({ gymLocation, onClick, setMarkerRef }: Props) => {
  const handleClick = useCallback(() => onClick(gymLocation), [onClick, gymLocation])

  const ref = useCallback(
    (marker: google.maps.marker.AdvancedMarkerElement) => setMarkerRef(marker, gymLocation.id),
    [setMarkerRef, gymLocation.id],
  )

  console.log(gymLocation)

  return (
    <AdvancedMarker position={gymLocation.position} ref={ref} onClick={handleClick}>
      <div className="p-2 border-brand border-2 bg-white rounded-full">
        <Image src={'/logo/run-logo.svg'} height={20} width={20} alt="icon" />
      </div>
    </AdvancedMarker>
  )
}
