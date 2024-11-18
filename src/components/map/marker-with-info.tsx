// マーカーコンポーネント
'use client'

import { useEffect } from 'react'

import { useMap } from '@vis.gl/react-google-maps'

import { LocationType } from '@/types'

interface Props {
  location: LocationType
}

export const MarkerWithInfo = ({ location }: Props) => {
  const map = useMap()

  useEffect(() => {
    if (!map) return

    const infoWindow = new google.maps.InfoWindow({
      content: `${location.lat}, ${location.lng}`,
      disableAutoPan: true,
    })

    const marker = new google.maps.Marker({
      position: location,
      map,
    })

    marker.addListener('click', () => {
      infoWindow.setContent(`${location.lat}, ${location.lng}`)
      infoWindow.open(map, marker)
    })
  }, [map, location])

  return null
}
