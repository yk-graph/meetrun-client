/*
  - フロントエンド側で日付を扱うためのカスタムフック
  - convertJstDate : GMT+0900 (日本標準時) で受け取った日付を日本時間に変換して返す
*/

interface DateOptions {
  date: Date
  month?: boolean
  day?: boolean
  hour?: boolean
  minute?: boolean
  hour12?: boolean
  weekday?: boolean
  toJST?: boolean
}

export const useDate = () => {
  function convertJstDate({
    date,
    month = true,
    day = true,
    hour = true,
    minute = true,
    hour12 = false,
    weekday = true,
    toJST = false,
  }: DateOptions): string {
    let convertedDate = date
    // GMT+0900 (日本標準時) で受け取った日付を日本時間に変換
    if (toJST) {
      convertedDate = new Date(date.getTime() - 9 * 60 * 60 * 1000)
    }

    return convertedDate.toLocaleString('ja-JP', {
      month: month ? 'numeric' : undefined,
      day: day ? 'numeric' : undefined,
      hour: hour ? 'numeric' : undefined,
      minute: minute ? '2-digit' : undefined,
      hour12: hour12 ? true : false,
      weekday: weekday ? 'short' : undefined,
    })
  }

  return {
    convertJstDate,
  }
}
