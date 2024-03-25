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
export { default as PREFECTURE } from './prefecture'
export { default as SIZE } from './size'
