/*
  指定した文字列に従って日本時間のDateオブジェクトを返す
  DBには UTC で保存されているが、データを取得して展開する時はJSTで表示するためのユーティリティ関数
*/

const getJSTdate = (date: Date): Date => {
  const offset = 9 * 60 * 60 * 1000 // JST +9:00
  const jaDate = new Date(date.getTime() + offset)

  return jaDate
}

export default getJSTdate
