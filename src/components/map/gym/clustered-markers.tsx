import Image from 'next/image'
import { useCallback, useEffect, useMemo, useState } from 'react'

import { GridAlgorithm, type Marker, MarkerClusterer } from '@googlemaps/markerclusterer'
import { InfoWindow, useMap } from '@vis.gl/react-google-maps'

import { GymLocationType } from '@/types'

import { GymMarker } from './gym-marker'

interface Props {
  gymLocations: GymLocationType[]
}

export const ClusteredMarkers = ({ gymLocations }: Props) => {
  const [markers, setMarkers] = useState<{ [key: string]: Marker }>({})
  const [selectedKey, setSelectedKey] = useState<string | null>(null)

  const selectedGym = useMemo(
    () => (gymLocations && selectedKey ? gymLocations.find((item) => item.id === selectedKey)! : null),
    [gymLocations, selectedKey]
  )

  const map = useMap()

  const clusterer = useMemo(() => {
    if (!map) return null

    // return new MarkerClusterer({
    //   map,
    //   algorithm: new GridAlgorithm({ maxZoom: 16, maxDistance: 4000 }),
    // })
    return new MarkerClusterer({ map })
  }, [map])

  useEffect(() => {
    if (!clusterer) return

    clusterer.clearMarkers()
    clusterer.addMarkers(Object.values(markers))
  }, [clusterer, markers])

  const setMarkerRef = useCallback((marker: Marker | null, key: string) => {
    setMarkers((markers) => {
      if ((marker && markers[key]) || (!marker && !markers[key])) return markers

      if (marker) {
        return { ...markers, [key]: marker }
      } else {
        const { [key]: _, ...newMarkers } = markers

        return newMarkers
      }
    })
  }, [])

  const handleInfoWindowClose = useCallback(() => {
    setSelectedKey(null)
  }, [])

  const handleMarkerClick = useCallback((gymLocations: GymLocationType) => {
    setSelectedKey(gymLocations.id)
  }, [])

  return (
    <>
      {gymLocations.map((gym) => (
        <GymMarker key={gym.id} gymLocation={gym} onClick={handleMarkerClick} setMarkerRef={setMarkerRef} />
      ))}

      {selectedKey && (
        <InfoWindow
          anchor={markers[selectedKey]}
          onCloseClick={handleInfoWindowClose}
          headerContent={<h2 className="text-sm font-bold -mt-0.5">MeetRun{selectedGym?.name}</h2>}
          className="h-20"
        >
          <div className="absolute inset-0 mx-auto top-12 h-20 w-5/6">
            <Image
              src={`/image/gym/${selectedGym?.coverImage}`}
              alt={`MeetRun${selectedGym?.name}`}
              fill
              sizes="100%"
              priority
              className="object-cover rounded-md"
            />
          </div>
        </InfoWindow>
      )}
    </>
  )
}
