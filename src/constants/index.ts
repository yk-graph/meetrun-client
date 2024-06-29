/*
  [ToDo]
  - 都道府県,市区町村,職業 についてはDBにあるマスタデータを正として、それを参照して配列型のデータにする
    - npmコマンドで指定の処理を記述しておいて、実行すると自動でマスタデータを取得して配列型のデータにする
    - 保存するファイルは client/src/constants/prefecture.ts のような命名にしておく
    - もし既にファイルがある場合は、一度削除してから実行するように指定する
*/

export { default as AGE } from './age'
export { default as CATEGORY } from './category'
export { default as CITY } from './city'
export { default as GENDER } from './gender'
export { default as JOB } from './job'
export { default as MENU } from './menu'
export { default as PREFECTURE } from './prefecture'

export const SWITCH_OFFSET_HEIGHT = 300 // ヘッダーの色を切り替えるスクロール量
export const ADD_HOUR = 1 // Postの開始時刻を設定する時に現在時刻 + n時間 を設定する際のn時間
export const TITLE_MIN_LENGTH = 4 // Postのタイトルの最小文字数
export const TITLE_MAX_LENGTH = 30 // Postのタイトルの最大文字数
export const PLACE_MIN_LENGTH = 1 // Postの場所の最小文字数
export const PLACE_MAX_LENGTH = 8 // Postの場所の最大文字数
export const FETCH_USER_LIMIT = 40 // 1ページあたりのユーザー取得数
