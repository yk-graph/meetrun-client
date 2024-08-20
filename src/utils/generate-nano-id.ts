/*
  - 指定した文字列（STRで指定）からランダムに文字列を生成する関数
  - 生成される文字列の長さはlengthで指定（デフォルトは10で指定）
  - customAlphabetの参照：https://github.com/ai/nanoid?tab=readme-ov-file#custom-alphabet-or-size
*/

import { customAlphabet } from 'nanoid'

export function generateNanoId(length = 10): string {
  const STR = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const nanoId = customAlphabet(STR, length)()

  return nanoId
}
