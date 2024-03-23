/**
 * 引数に指定した長さのNanoIdを生成する関数
 * @type {number}
 * @returns {string}
 */

import { customAlphabet } from 'nanoid'

const generateNanoId = (length = 10): string => {
  const STR = '0123456789abcdefghijklmnopqrstuvwxyz'

  return customAlphabet(STR, length)()
}

export default generateNanoId
