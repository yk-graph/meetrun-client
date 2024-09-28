// DBに保存されている時刻を表示形式を整えて表示するための関数

interface DateOptions {
  date: Date
  year?: boolean
  month?: boolean
  day?: boolean
  hour?: boolean
  minute?: boolean
  hour12?: boolean
  weekday?: boolean
}

export function formatJstString({
  date,
  year = false,
  month = true,
  day = true,
  hour = true,
  minute = true,
  hour12 = false,
  weekday = true,
}: DateOptions): string {
  const targetDate = new Date(date.getTime() - 9 * 60 * 60 * 1000)

  return targetDate.toLocaleString('ja-JP', {
    year: year ? 'numeric' : undefined,
    month: month ? 'numeric' : undefined,
    day: day ? 'numeric' : undefined,
    hour: hour ? 'numeric' : undefined,
    minute: minute ? '2-digit' : undefined,
    hour12: hour12 ? true : false,
    weekday: weekday ? 'short' : undefined,
    timeZone: 'Asia/Tokyo',
  })
}
