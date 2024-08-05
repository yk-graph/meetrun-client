export function utcToJst(utcDate: string | Date): Date {
  const date = new Date(utcDate)
  return new Date(date.toLocaleString('en-US', { timeZone: 'Asia/Tokyo' }))
}
