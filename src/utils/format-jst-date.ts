interface DateOptions {
  date: Date
  month?: boolean
  day?: boolean
  hour?: boolean
  minute?: boolean
  hour12?: boolean
  weekday?: boolean
}

export function formatJstDate({
  date,
  month = true,
  day = true,
  hour = true,
  minute = true,
  hour12 = false,
  weekday = true,
}: DateOptions): string {
  return date.toLocaleString('ja-JP', {
    month: month ? 'numeric' : undefined,
    day: day ? 'numeric' : undefined,
    hour: hour ? 'numeric' : undefined,
    minute: minute ? '2-digit' : undefined,
    hour12: hour12 ? true : false,
    weekday: weekday ? 'short' : undefined,
  })
}
