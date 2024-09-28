// プログラム側で new Date() で時刻を取得 -> 日時はUTCなのでJSTに変換するための関数
// DBに保存するタイムゾーンはJSTで設計 -> プログラムからDBに保存する際はそのままJSTを送るようにする

export function formatJstDate(utcDate: string | Date): Date {
  const date = new Date(utcDate)
  return new Date(date.getTime() + 9 * 60 * 60 * 1000)
}
