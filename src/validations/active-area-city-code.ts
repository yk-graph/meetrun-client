import { z } from 'zod'

// ActiveAreaの市区町村データのスキーマ
export const activeAreaCityCodeSchema = z
  .array(z.string())
  .min(1, '活動エリアを1つ以上選択してください')
  .max(10, '活動エリアは最大10個まで選択可能です')
