import { Age, Category, EntryStatus, Gender, Job, Prefecture } from '@/enums'

export function EnumToValue(enumType: 'age' | 'category' | 'gender' | 'job' | 'prefecture' | 'entryStatus'): string[] {
  let values: string[] = []

  // [Tips] Enumのkeyの部分である数値を除外して、値の配列を取得する方法
  switch (enumType) {
    case 'age':
      values = Object.keys(Age).filter((key) => isNaN(Number(key)))
      break
    case 'category':
      values = Object.keys(Category).filter((key) => isNaN(Number(key)))
      break
    case 'gender':
      values = Object.keys(Gender).filter((key) => isNaN(Number(key)))
      break
    case 'job':
      values = Object.keys(Job).filter((key) => isNaN(Number(key)))
      break
    case 'prefecture':
      values = Object.keys(Prefecture).filter((key) => isNaN(Number(key)))
      break
    case 'entryStatus':
      values = Object.keys(EntryStatus).filter((key) => key)
      break
    default:
      break
  }

  return values
}
