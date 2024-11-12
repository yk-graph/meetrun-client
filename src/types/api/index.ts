/* Tips: ジェネリック型を使ったAPIレスポンスの型定義
使用例：
  文字列を返すAPI
  type StringResponse = ApiResponse<string>
  -> { success: true, data: "Hello", statusCode: 200 }

  ユーザー情報を返すAPI
  type UserResponse = ApiResponse<User>
  -> { success: true, data: { id: 1, name: "John" }, statusCode: 200 }
*/

export type ApiResponse<T> = {
  success: boolean // API呼び出しの成功/失敗を示すフラグ
  data?: T // 成功時のレスポンスデータ（ジェネリック型T）
  error?: string // エラー時のメッセージ
  statusCode: number // HTTPステータスコード
}
