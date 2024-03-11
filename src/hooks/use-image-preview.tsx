/*
  画像ファイルのFileデータを受け取ってプレビュー用のURLを返却するhooks
  [Tips] 引数で取得したfileのデータをbase64に変換してimageUrlを生成する方法
*/

interface PreviewUrlProps {
  file: File | null
}

const useImagePreview = () => {
  const getPreviewUrl = async ({ file }: PreviewUrlProps): Promise<string | null> => {
    let imageUrl = ''

    if (!file) {
      return null
    }

    // FileReaderを使ってfileをbase64に変換する
    let reader = new FileReader()
    reader.readAsDataURL(file)

    // [Tips] Promiseを使って読み込みが完了するまで待つ
    await new Promise<void>((resolve) => (reader.onload = () => resolve()))

    const base64 = reader.result
    if (base64 && typeof base64 === 'string') {
      imageUrl = base64
    }

    return imageUrl
  }

  return {
    getPreviewUrl,
  }
}

export default useImagePreview
