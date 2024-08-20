interface NoteDisplayProps {
  heading: string
  note: string
}

export const NoteDisplay = ({ heading, note }: NoteDisplayProps) => {
  return (
    <div className="space-y-1">
      <h3 className="text-sm font-bold">{heading}</h3>
      <p className="text-sm whitespace-pre-wrap leading-6">{note}</p>
    </div>
  )
}
