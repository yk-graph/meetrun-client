'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'

import { MarkerClusterer, SuperClusterAlgorithm, type Marker } from '@googlemaps/markerclusterer'
import { InfoWindow, useMap } from '@vis.gl/react-google-maps'

import { GymLocationType } from '@/types'

import { GymMarker } from './gym-marker'
import Link from 'next/link'

interface Props {
  gymLocations: GymLocationType[]
  buttonLabel: string
  prefixHref: string
}

export const ClusteredMarkers = ({ gymLocations, buttonLabel, prefixHref }: Props) => {
  const router = useRouter()
  const [markers, setMarkers] = useState<{ [key: string]: Marker }>({})
  const [selectedKey, setSelectedKey] = useState<string | null>(null)

  const selectedGym = useMemo(
    () => (gymLocations && selectedKey ? gymLocations.find((item) => item.id === selectedKey)! : null),
    [gymLocations, selectedKey],
  )

  const map = useMap()

  const clusterer = useMemo(() => {
    if (!map) return null

    return new MarkerClusterer({
      map,
      algorithm: new SuperClusterAlgorithm({ radius: 200 }),
    })
    // return new MarkerClusterer({ map })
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
          <div className="absolute inset-0 mx-auto top-12 h-20 w-5/6 rounded-md overflow-hidden group">
            <Image
              src={selectedGym?.coverImage || '/image/gym/image-0.jpg'}
              alt={`MeetRun${selectedGym?.name}`}
              fill
              sizes="100%"
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition group-hover:duration-300" />
            <div className="absolute z-10 inset-0 h-fit w-fit m-auto">
              <Link
                href={`${prefixHref}${selectedGym?.id}`}
                prefetch
                className="py-1 px-2 text-xs border border-white rounded-md text-white font-bold transition-all group-hover:bg-white group-hover:text-primary group-hover:duration-300"
              >
                {buttonLabel}
              </Link>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  )
}
