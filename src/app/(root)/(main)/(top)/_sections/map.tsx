'use client'

import { useCallback, useRef, useState } from 'react'
import { GoogleMap, Marker, OverlayView, useJsApiLoader } from '@react-google-maps/api'

import { Loading } from '@/components/common'
import { PostCard } from '@/components/post'
import { MapType, Post, SafeUser } from '@/types'

interface MapProps {
  user: SafeUser | null
  posts: Post[] | null
  center: { lat: number; lng: number } | null
}

const containerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '8px',
}

const mapOptions = {
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: false,
}

const Map = ({ user, posts, center }: MapProps) => {
  const mapRef = useRef<MapType | null>(null)
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!,
  })

  const onLoad = useCallback((map: MapType) => {
    mapRef.current = map
  }, [])

  const onUnmount = useCallback(() => {
    mapRef.current = null
  }, [])

  const handleClickMarker = useCallback(
    (post: Post) => {
      setSelectedPost((prev) => (prev?.id === post.id ? null : post))

      if (mapRef.current) {
        mapRef.current.panTo({ lat: post.lat, lng: post.lng })
      }
    },
    [posts]
  )

  return isLoaded && center ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={16}
      onLoad={onLoad}
      onUnmount={onUnmount}
      options={mapOptions}
    >
      {posts &&
        posts.map((post) => (
          <>
            <Marker key={post.id} position={{ lat: post.lat, lng: post.lng }} onClick={() => handleClickMarker(post)} />
            {selectedPost && (
              <OverlayView
                position={{ lat: selectedPost.lat, lng: selectedPost.lng }}
                mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
                getPixelPositionOffset={() => ({ x: -112, y: -305 })}
              >
                <div className="absolute z-50">
                  <PostCard user={user} post={selectedPost} />
                </div>
              </OverlayView>
            )}
          </>
        ))}
    </GoogleMap>
  ) : (
    <Loading />
  )
}

export default Map
