import {
  ActiveArea as PrismaActiveArea,
  Job as PrismaJob,
  Meet as PrismaMeet,
  Post as PrismaPost,
  PostCategory as PrismaPostCategory,
  User as PrismaUser,
} from '@prisma/client'

// Google Maps Types
export type LatLngLiteralType = google.maps.LatLngLiteral
export type MapType = google.maps.Map
export type MarkerType = google.maps.marker.AdvancedMarkerElement

// Post Types
type Meet = PrismaMeet & {
  user: PrismaUser
}
export type Post = PrismaPost & {
  user: PrismaUser
  postCategories: PrismaPostCategory[]
  meets: Meet[]
}

// Profile Types
export type Profile = PrismaUser & {
  jobs?: PrismaJob[]
  activeAreas?: PrismaActiveArea[]
}

// User Types
export type SafeUser = Omit<PrismaUser, 'password'> & {
  jobs?: PrismaJob[]
  activeAreas?: PrismaActiveArea[]
  meets: Meet[]
}
