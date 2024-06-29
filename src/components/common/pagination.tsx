'use client'

import { useSearchParams } from 'next/navigation'

import {
  Pagination as PaginationWrapper,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { useCallback, useMemo } from 'react'

interface PaginationProps {
  currentPage: number // urlに含まれるpageのパラメータの値
  totalPage: number // ページの総数
  hasPageParams: boolean // urlにpageパラメータが含まれているか
  hasOtherParams: boolean // urlにpage以外のパラメータが含まれているか
}

const Pagination = ({ currentPage, totalPage, hasPageParams, hasOtherParams }: PaginationProps) => {
  const searchParams = useSearchParams()

  // [Tips] パラメータ部分を取得する方法
  const query = searchParams.toString()

  // ページのパラメータを取得する関数
  const createQuery = useCallback(
    (page: number) => {
      let newQuery = '/users'

      if (hasOtherParams) {
        // 現在のURLが /users?gender=1&age=2&page=2 のようにpage以外のパラメータ + pageのパラメータが含まれている場合
        if (hasPageParams) {
          newQuery = newQuery + '?' + query.replace(/&page=[^&]*/g, `&page=${page}`)
        } else {
          // 現在のURLが /users?gender=1&age=2 のようにpage以外のパラメータが含まれている場合
          newQuery = newQuery + '?' + query + `&page=${page}`
        }
      } else {
        // 現在のURLが /users?page=2 のようにpageのパラメータのみが含まれている場合 | 現在のURLが /users のようにパラメータが含まれていない場合
        newQuery = newQuery + '?' + `&page=${page}`
      }

      return newQuery
    },
    [query]
  )

  const isStart = useMemo(() => currentPage === 1 || !currentPage, [currentPage])
  const isEnd = useMemo(() => currentPage >= totalPage, [currentPage, totalPage])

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

export default Pagination
