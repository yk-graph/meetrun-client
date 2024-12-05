/*
  画像ファイルのFileデータを受け取ってプレビュー用のURLを返却する関数
  Tips: 引数で取得したfileのデータをbase64に変換してimageUrlを生成する方法
*/

export function useImage() {
  const generateImagePreviewUrl = async ({ file }: { file: File | null }): Promise<string | null> => {
    let imagePreviewUrl = ''

    if (!file) {
      return null
    }

    // FileReaderを使ってfileをbase64に変換する
    const reader = new FileReader()
    reader.readAsDataURL(file)

    // Tips: Promiseを使って読み込みが完了するまで待つ
    await new Promise<void>((resolve) => (reader.onload = () => resolve()))

    const base64 = reader.result

    if (base64 && typeof base64 === 'string') {
      imagePreviewUrl = base64
    }

    return imagePreviewUrl
  }

  return { generateImagePreviewUrl }
}
