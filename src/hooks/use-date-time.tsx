const useDateTime = () => {
  interface ExchangeJaDateOptions {
    date: Date
    month?: boolean
    day?: boolean
    hour?: boolean
    minute?: boolean
    hour12?: boolean
    weekday?: boolean
  }
  // 日本時間に変換する関数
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

  interface GetTargetTimeOptions {
    currentDate: Date
    addHour: number
  }
  // 現在時刻から起算して指定した時間後の時刻を取得する関数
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

  return { exchangeJaDate, getTargetTime, exchangeStringToDate }
}

export default useDateTime
