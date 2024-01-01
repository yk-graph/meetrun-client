import { EventsSection, MapSection, ProgramsSection, SearchSection } from './_sections'

export default async function TopPage() {
  return (
    <>
      <SearchSection />
      <ProgramsSection />
      <EventsSection />
      <MapSection />
    </>
  )
}
