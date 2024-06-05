'use client'
import { useRef, useEffect, ReactNode } from 'react'
import { createRoot, Root } from 'react-dom/client'

import { LatLngLiteralType, MapType, MarkerType } from '@/types/google-map'

interface MarkerProps {
  map: MapType | null
  position: LatLngLiteralType
  children: ReactNode
}

const Marker = ({ map, position, children }: MarkerProps) => {
  const markerRef = useRef<MarkerType>()
  const rootRef = useRef<Root>()

  useEffect(() => {
    if (!rootRef.current) {
      const container = document.createElement('div')
      rootRef.current = createRoot(container)
      markerRef.current = new google.maps.marker.AdvancedMarkerElement({
        position,
        content: container,
      })
    }
  }, [])

  useEffect(() => {
    if (!markerRef.current || !rootRef.current) return
    rootRef.current.render(children)
    markerRef.current.position = position
    markerRef.current.map = map
  }, [map, position, children])

  return <></>
}

export default Marker
