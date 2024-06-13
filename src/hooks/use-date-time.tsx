const useDateTime = () => {
  /*
    Date型の値を指定した形式の日本時間に変換する関数 -> 例: 2022/01/01 12:00:00 -> 1/1(土) 12:00
  */
  interface ExchangeJaDateOptions {
    date: Date
    month?: boolean
    day?: boolean
    hour?: boolean
    minute?: boolean
    hour12?: boolean
    weekday?: boolean
  }

  const exchangeJaDate = ({
    date,
    month = true,
    day = true,
    hour = true,
    minute = true,
    hour12 = false,
    weekday = true,
  }: ExchangeJaDateOptions): string => {
    return date.toLocaleString('ja-JP', {
      month: month ? 'numeric' : undefined,
      day: day ? 'numeric' : undefined,
      hour: hour ? '2-digit' : undefined,
      minute: minute ? '2-digit' : undefined,
      hour12: hour12 ? true : false,
      weekday: weekday ? 'short' : undefined,
    })
  }

  /*
    現在時刻から起算して指定した時間後の時刻を取得する関数
  */
  interface GetTargetTimeOptions {
    currentDate: Date
    addHour: number
  }

  const getTargetTime = ({ currentDate, addHour }: GetTargetTimeOptions): string => {
    // 日本時刻に変換して分の部分を00もしくは30にする ex: 18:09 -> 18:30 / 18:46 -> 19:00
    const targetJaTime = exchangeJaDate({ date: currentDate, month: false, day: false, weekday: false })
    const [targetJaHour, targetJaMinute] = targetJaTime.split(':')
    const targetJaHourNumber = Number(targetJaHour)
    const targetJaMinuteNumber = Number(targetJaMinute)

    if (targetJaMinute === '00') {
      return `${(targetJaHourNumber + addHour) % 24}:00`
    } else if (targetJaMinute === '30') {
      return `${(targetJaHourNumber + addHour) % 24}:30`
    } else if (targetJaMinuteNumber < 30) {
      return `${(targetJaHourNumber + addHour) % 24}:30`
    } else {
      return `${(targetJaHourNumber + 1 + addHour) % 24}:00`
    }
  }

  interface ExchangeStringToDateOptions {
    date: Date
    stringTime: string
  }
  // 文字列の時刻をDate型に変換する関数
  const exchangeStringToDate = ({ date, stringTime }: ExchangeStringToDateOptions): Date => {
    const [hour, minute] = stringTime.split(':')
    date.setHours(Number(hour), Number(minute), 0, 0)
    return date
  }

  /*
    Date型の値を yyyy-mm-dd に変換する関数 -> 例: 2022/01/01 12:00:00 -> 2022-01-01
  */
  const exchangeDateToParams = (date: Date): string => {
    // [Tips] padStartメソッドを使用して、月と日が一桁の場合でも二桁になるようにゼロで埋める
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0') // 月は0から始まるので+1する
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  }

  return { exchangeJaDate, getTargetTime, exchangeStringToDate, exchangeDateToParams }
}

export default useDateTime
