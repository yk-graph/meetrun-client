import { Tag } from '@prisma/client'

import { Option } from '@/components/ui/multiple-selector'
import { City, Prefecture } from '@/enums'

type FormatQueryToOptionsType = {
  type: 'prefercture' | 'city' | 'tag'
  query?: string | string[]
  tags?: Tag[] | null
}

export function formatQueryToOptions({ type, query, tags }: FormatQueryToOptionsType): Option[] {
  switch (type) {
    case 'prefercture':
      const preferctureQueryOptions = Array.isArray(query)
        ? query.map((item) => ({
            value: item,
            label: Prefecture[item as keyof typeof Prefecture] as unknown as string, // [Tips] as unknown as stringを使うことで、Enumの値をstringに変換することができる
          }))
        : query
        ? [{ value: query, label: Prefecture[query as keyof typeof Prefecture] as unknown as string }]
        : []
      return preferctureQueryOptions

    case 'city':
      const cityQueryOptions = Array.isArray(query)
        ? query.map((item) => ({
            value: item,
            label: City[item as keyof typeof City] as unknown as string,
          }))
        : query
        ? [{ value: query, label: City[query as keyof typeof City] as unknown as string }]
        : []
      return cityQueryOptions

    case 'tag':
      const tagArray = Array.isArray(query) ? query : query ? [query] : []
      const tagQueryOptions =
        tags
          ?.filter((item) => tagArray.includes(item.id.toString()))
          .map((tag) => ({
            value: tag.id.toString(),
            label: tag.label,
          })) || []
      return tagQueryOptions

    default:
      return []
  }
}
