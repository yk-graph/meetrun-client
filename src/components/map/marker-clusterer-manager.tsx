'use client'

import { useEffect, useState } from 'react'

import { useMap } from '@vis.gl/react-google-maps'
import { MarkerClusterer } from '@googlemaps/markerclusterer'

import { GymLocationType } from '@/types'

import { MarkerWithInfo } from './marker-with-info'

interface Props {
  gymLocations: GymLocationType[]
}

export const MarkerClustererManager = ({ gymLocations }: Props) => {
  const map = useMap()
  const [clusterer, setClusterer] = useState<MarkerClusterer | null>(null)

  useEffect(() => {
    if (!map || clusterer) return

    const markers = gymLocations.map(({ location }) => {
      return new google.maps.Marker({
        position: location,
      })
    })

    const newClusterer = new MarkerClusterer({
      markers,
      map,
      // maxZoom: 15,  // このズームレベル以上ではクラスタ化しない
      // minZoom: 3,   // このズームレベル以下ではクラスタ化する
    })

    setClusterer(newClusterer)

    return () => {
      if (newClusterer) {
        newClusterer.clearMarkers()
      }
    }
  }, [map, gymLocations])

  return (
    <>
      {gymLocations.map(({ id, location }) => (
        <MarkerWithInfo key={id} location={location} />
      ))}
    </>
  )
}
