import { create } from 'zustand'

type Location = {
  location: { lat: number | null; lng: number | null }
  setLocation: (location: { lat: number; lng: number }) => void
}

const useLocation = create<Location>((set) => ({
  location: { lat: null, lng: null },
  setLocation: (location) => set({ location }),
}))

export default useLocation
