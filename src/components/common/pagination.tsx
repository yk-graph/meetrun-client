'use client'

import { useSearchParams } from 'next/navigation'
import qs from 'query-string'

import {
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Pagination as PaginationWrapper,
} from '@/components/ui/pagination'

interface PaginationProps {
  currentPage: number // urlに含まれるpageのパラメータの値
  totalPage: number // ページの総数
}

export const Pagination = ({ currentPage, totalPage }: PaginationProps) => {
  const searchParams = useSearchParams()

  // ページを引数に受け取って新たにクエリを作成する
  const createQuery = (page: number) => {
    const currentParams = qs.parse(searchParams.toString()) // Tips: searchParams.toString()でURLSearchParamsを文字列に変換

    const query = qs.stringify({ ...currentParams, page })
    return `?${query}`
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
