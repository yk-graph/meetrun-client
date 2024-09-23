import {
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Pagination as PaginationWrapper,
} from '@/components/ui/pagination'
import { GymSearchParams, UserSearchParams } from '@/types'

interface PaginationProps {
  pageType: 'program' | 'user' | 'gym' | 'adminProgram' | 'adminUser' | 'adminGym'
  currentPage: number // urlに含まれるpageのパラメータの値
  totalPage: number // ページの総数
  hasPageParams: boolean // urlにpageパラメータが含まれているか
  hasParams: boolean // urlにpage以外のパラメータが含まれているか
  searchParams: UserSearchParams | GymSearchParams
}

export const Pagination = ({
  pageType,
  currentPage,
  totalPage,
  hasPageParams,
  hasParams,
  searchParams,
}: PaginationProps) => {
  // ページのパラメータを取得する関数
  const createQuery = (page: number) => {
    // [Tips] 新しいURLSearchParamsオブジェクトを作成する方法
    const urlSearchParams = new URLSearchParams()
    Object.entries(searchParams).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((item) => urlSearchParams.append(key, item))
      } else if (value !== undefined) {
        urlSearchParams.append(key, value.toString())
      }
    })
    const currentQueryString = urlSearchParams.toString()

    let newQuery: string
    switch (pageType) {
      case 'program':
        newQuery = '/programs'
        break
      case 'user':
        newQuery = '/users'
        break
      case 'gym':
        newQuery = '/gyms'
        break
      case 'adminProgram':
        newQuery = '/admin/programs'
        break
      case 'adminUser':
        newQuery = '/admin/users'
        break
      case 'adminGym':
        newQuery = '/admin/gyms'
        break
    }

    if (hasParams) {
      // 現在のURLが /users?gender=1&age=2&page=2 のようにpage以外のパラメータ + pageのパラメータが含まれている場合
      if (hasPageParams) {
        newQuery = newQuery + '?' + currentQueryString.replace(/&page=[^&]*/g, `&page=${page}`)
      } else {
        // 現在のURLが /users?gender=1&age=2 のようにpage以外のパラメータが含まれている場合
        newQuery = newQuery + '?' + currentQueryString + `&page=${page}`
      }
    } else {
      // 現在のURLが /users?page=2 のようにpageのパラメータのみが含まれている場合 | 現在のURLが /users のようにパラメータが含まれていない場合
      newQuery = newQuery + '?' + `&page=${page}`
    }

    return newQuery
  }

  const isStart = currentPage === 1 || !currentPage
  const isEnd = currentPage >= totalPage

  // 表示するページ数が5以下の時
  if (totalPage <= 5) {
    return (
      <PaginationWrapper>
        <PaginationContent>
          {/* 最初のページではない時はPrevアイコンを表示させる */}
          {!isStart && (
            <PaginationItem>
              <PaginationPrevious href={createQuery(currentPage - 1)} />
            </PaginationItem>
          )}

          {[...Array(totalPage)].map((_, index) => {
            const pageNumber = index + 1
            const isActive = pageNumber === currentPage

            return (
              <PaginationItem key={pageNumber}>
                <PaginationLink href={createQuery(pageNumber)} isActive={isActive}>
                  {pageNumber}
                </PaginationLink>
              </PaginationItem>
            )
          })}

          {/* 最後のページではない時はNextアイコンを表示させる */}
          {!isEnd && (
            <PaginationItem>
              <PaginationNext href={createQuery(currentPage + 1)} />
            </PaginationItem>
          )}
        </PaginationContent>
      </PaginationWrapper>
    )
  }

  // 表示するページ数が6以上の時
  return (
    <PaginationWrapper>
      <PaginationContent>
        {/* 最初のページではない時はPrevアイコンを表示させる */}
        {!isStart && (
          <PaginationItem>
            <PaginationPrevious href={createQuery(currentPage - 1)} />
          </PaginationItem>
        )}

        {/* pageパラメータが 1,2 のケース = 最初の2つ目までのケース */}
        {currentPage <= 2 &&
          [...Array(5)].map((_, index) => {
            const pageNumber = index + 1
            const isActive = pageNumber === currentPage

            return (
              <PaginationItem key={pageNumber}>
                <PaginationLink href={createQuery(pageNumber)} isActive={isActive}>
                  {pageNumber}
                </PaginationLink>
              </PaginationItem>
            )
          })}

        {/* pageパラメータが ページ総数-1以上 のケース = 最後の2つ目までのケース */}
        {currentPage >= totalPage - 1 &&
          [...Array(5)].map((_, index) => {
            const pageNumber = totalPage + index - 4
            const isActive = pageNumber === currentPage

            return (
              <PaginationItem key={pageNumber}>
                <PaginationLink href={createQuery(pageNumber)} isActive={isActive}>
                  {pageNumber}
                </PaginationLink>
              </PaginationItem>
            )
          })}

        {/* 上記以外のケース = ページが3以上 かつ 最後のページから2ページ目までのケース */}
        {currentPage >= 3 &&
          currentPage <= totalPage - 2 &&
          [...Array(5)].map((_, index) => {
            const pageNumber = currentPage + index - 2
            const isActive = pageNumber === currentPage

            return (
              <PaginationItem key={pageNumber}>
                <PaginationLink href={createQuery(pageNumber)} isActive={isActive}>
                  {pageNumber}
                </PaginationLink>
              </PaginationItem>
            )
          })}

        {/* 最後のページではない時はNextアイコンを表示させる */}
        {!isEnd && (
          <PaginationItem>
            <PaginationNext href={createQuery(currentPage + 1)} />
          </PaginationItem>
        )}
      </PaginationContent>
    </PaginationWrapper>
  )
}
