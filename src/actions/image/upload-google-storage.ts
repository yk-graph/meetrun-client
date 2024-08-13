import { ActionsReturnType } from '@/types'
import { v4 as uuidv4 } from 'uuid'

export const uploadGoogleStorage = async ({
  file,
  dirName,
}: {
  file: File
  dirName: 'users' | 'gyms' | 'programs' | 'events' | 'posts'
}): Promise<ActionsReturnType> => {
  // [Tips] cloudStorageのバスケットの中に存在するフォルダに画像をアップロードしたい場合は、 [フォルダ名/ファイル名] としてfileNameを設定する
  const fileName = `${dirName}/${uuidv4()}`

  // 画像データをcloudStorageにアップロードするためのURLと必要な画像データを取得する
  const res = await fetch(`/api/uplaod-image?fileName=${fileName}`)
  const data = await res.json()

  if (!res.ok) {
    return {
      success: false,
      message: '画像のアップロードに失敗しました',
    }
  }

  const { url, fields } = data

  // [Tips] FormDataを使ってアップロードするデータを成形する方法
  // [Tips] Object.entriesを使って送信したいオブジェクトを配列に変換する -> 配列に変換したオブジェクトをforEachで回してkey, value形式に変換する -> FormDataに追加する
  const body = new FormData()
  Object.entries({ ...fields, file }).forEach(([key, value]) => {
    body.append(key, value as string | Blob)
  })

  // [Tips] cloudStorageで用意されたアップロードの際に使用するエンドポイントを指定してファイルをアップロードする
  const uploaderResponse = await fetch(url, { method: 'POST', body })

  if (!uploaderResponse.ok) {
    return {
      success: false,
      message: '画像のアップロードに失敗しました',
    }
  } else {
    // 成功時にはアップロードした画像のURLを返す
    return {
      success: true,
      message: '画像のアップロードに成功しました',
      result: uploaderResponse.url + fileName,
    }
  }
}
