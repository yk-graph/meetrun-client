/*
  指定した文字列に従ってUTCのDateオブジェクトを返す
*/

const getUTCdate = (target: 'now' | 'today' | 'tomorrow' | 'week' | 'month'): Date => {
  switch (target) {
    case 'now':
      return new Date()

    // 当日の23時59分59秒 に該当するUTC時刻を返却する
    case 'today':
      const limitToday = new Date()
      limitToday.setHours(23, 59, 59, 999)

      return limitToday

    // 翌日の23時59分59秒 に該当するUTC時刻を返却する
    case 'tomorrow':
      const limitTomorrow = new Date()
      limitTomorrow.setDate(limitTomorrow.getDate() + 1)
      limitTomorrow.setHours(23, 59, 59, 999)

      return limitTomorrow

    // 1週間後の23時59分59秒 に該当するUTC時刻を返却する
    case 'week':
      const limitWeek = new Date()
      limitWeek.setDate(limitWeek.getDate() + 7)
      limitWeek.setHours(23, 59, 59, 999)

      return limitWeek

    // 1ヶ月後の23時59分59秒 に該当するUTC時刻を返却する
    case 'month':
      const limitMonth = new Date()
      limitMonth.setMonth(limitMonth.getMonth() + 1)
      limitMonth.setHours(23, 59, 59, 999)

      return limitMonth
  }
}

export default getUTCdate
