import { EventsSection, MapSection, ProgramsSection, SearchSection } from './_sections'

export default async function ContentsPage() {
  return (
    <>
      <SearchSection />
      <ProgramsSection />
      <EventsSection />
      <MapSection />
    </>
  )
}
