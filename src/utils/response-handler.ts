/* Tips: ApiResponse<T> | ApiResponse<never> の型定義の使い方
ジェネリック型：ジェネリック型Tには、任意の型が入れられる
  type ApiResponse<T> = {
    success: boolean
    data?: T        // Tの型のデータを持つことができる
    error?: string
    statusCode: number
  }

  const stringResponse: ApiResponse<string> = {
    success: true,
    data: "こんにちは",  // string型のデータ
    statusCode: 200
  }

  const userResponse: ApiResponse<User> = {
    success: true,
    data: { id: 1, name: "John" },  // User型のデータ
    statusCode: 200
  }

never型：neverは「絶対に値を持たない」型 | エラーレスポンスではdataプロパティを使用しないことを示す
  type ApiResponse<never> = {
    success: boolean
    data?: never    // 決して値を持つことができない
    error?: string
    statusCode: number
  }

  const errorResponse: ApiResponse<never> = {
    success: false,
    error: "エラーが発生しました",
    statusCode: 400
    // dataプロパティは含められない
  }
*/

import { type ActionResponse } from '@/types'

// 共通のエラーレスポンス生成関数
export function createErrorResponse(message: string, statusCode: number): ActionResponse<never> {
  return {
    success: false,
    error: message,
    statusCode,
  }
}

// 共通の成功レスポンス生成関数
export function createSuccessResponse<T>(data: T, statusCode: number = 200): ActionResponse<T> {
  return {
    success: true,
    data,
    statusCode,
  }
}
