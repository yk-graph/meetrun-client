import {
  EventsSection,
  MapSection,
  ProgramsSection,
  ResultSection,
  SearchSection,
} from './_sections'

export default async function TopPage() {
  return (
    <>
      <SearchSection />
      <ResultSection />
      <ProgramsSection />
      <EventsSection />
      <MapSection />
    </>
  )
}
