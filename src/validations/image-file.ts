import { z } from 'zod'

export const fileSchema = z
  .custom<File>((file) => {
    if (!(file instanceof File || file instanceof Blob)) {
      return false
    }
    // サイズチェック
    if (file.size > 5 * 1024 * 1024) {
      // 5MB
      return false
    }
    // タイプチェック
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      return false
    }
    return true
  }, '画像サイズを5MB以内 形式をjpegまたはpngにしてください')
  .optional()
