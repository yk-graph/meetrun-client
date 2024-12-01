/* Tips: ジェネリック型を使ったレスポンスの型定義
使用例：
  文字列を返すAPI
  type StringResponse = ActionResponse<string>
  -> { success: true, data: "Hello", statusCode: 200 }

  ユーザー情報を返すAPI
  type UserResponse = ActionResponse<User>
  -> { success: true, data: { id: 1, name: "John" }, statusCode: 200 }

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

type SuccessResponse<T> = {
  success: true
  data: T
  error?: never
  statusCode: number
}

type ErrorResponse = {
  success: false
  data?: never
  error: string
  statusCode: number
}

export type ActionResponse<T> = SuccessResponse<T> | ErrorResponse
