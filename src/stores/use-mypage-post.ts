import { create } from 'zustand'

import { Post } from '@/types/post'
import { DateSearchItem, StatusSearchItem } from '@/components/mypage/common/post-search-requirements'

type MypagePost = {
  // fetchした全てのPOSTデータを保持するstate
  initialPosts: Post[] | null
  setInitialPosts: (posts: Post[] | null) => void

  // データを絞り込んだ後に表示するためのstate
  filteredPost: Post[] | null

  // POSTを絞り込む関数
  filterPost: ({
    dateSearchTerm,
    statusSearchTerm,
  }: {
    dateSearchTerm: DateSearchItem
    statusSearchTerm: StatusSearchItem
  }) => void

  selectedDateTerm: DateSearchItem
  setSelectedDateTerm: (dateSearchItem: DateSearchItem) => void
  selectedStatusTerm: StatusSearchItem
  setSelectedStatusTerm: (statusSearchItem: StatusSearchItem) => void
}

const useMypagePost = create<MypagePost>((set, get) => ({
  initialPosts: null,
  setInitialPosts: (posts: Post[] | null) => set({ initialPosts: posts }),

  filteredPost: null,

  // POSTを絞り込む関数
  filterPost: ({ dateSearchTerm, statusSearchTerm }) => {
    const { initialPosts } = get()

    // POSTがない場合 -> 初期状態のnullのまま※何も処理しない
    if (!initialPosts) return

    const now = new Date()

    const today = new Date()
    today.setHours(23, 59, 59, 999)

    const tomorrow = new Date(today)
    tomorrow.setDate(today.getDate() + 1)

    const week = new Date(today)
    week.setDate(today.getDate() + 7)

    const month = new Date(today)
    month.setMonth(today.getMonth() + 1)

    let _filteredPost: Post[] = []

    // 日程の絞り込み条件によってPOSTを絞り込む
    switch (dateSearchTerm) {
      case 'today':
        _filteredPost = initialPosts.filter((post) => post.startDate > now && post.startDate <= today)
        break

      case 'tomorrow':
        _filteredPost = initialPosts.filter((post) => post.startDate > today && post.startDate <= tomorrow)
        break

      case 'week':
        _filteredPost = initialPosts.filter((post) => post.startDate > now && post.startDate <= week)
        break

      case 'month':
        _filteredPost = initialPosts.filter((post) => post.startDate > now && post.startDate <= month)
        break

      case 'afterNow':
        _filteredPost = initialPosts.filter((post) => post.startDate > now)
        break

      case 'all':
        _filteredPost = initialPosts
        break

      default:
        break
    }

    // ステータスの絞り込み条件によってPOSTを絞り込む
    switch (statusSearchTerm) {
      case 'OPEN':
        _filteredPost = _filteredPost.filter((post) => post.status === 'OPEN')
        break

      case 'DONE':
        _filteredPost = _filteredPost.filter((post) => post.status === 'DONE')
        break

      case 'CANCEL':
        _filteredPost = _filteredPost.filter((post) => post.status === 'CANCEL')
        break

      case 'ALL':
        _filteredPost
        break

      default:
        break
    }

    set({ filteredPost: _filteredPost })
  },

  // 「絞り込み条件を選択する」の日程の項目の初期値
  selectedDateTerm: 'afterNow',
  setSelectedDateTerm: (dateSearchItem: DateSearchItem) => set({ selectedDateTerm: dateSearchItem }),

  // 「絞り込み条件を選択する」のステータスの項目の初期値
  selectedStatusTerm: 'OPEN',
  setSelectedStatusTerm: (statusSearchItem: StatusSearchItem) => set({ selectedStatusTerm: statusSearchItem }),
}))

export default useMypagePost
