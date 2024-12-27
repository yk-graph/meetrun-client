'use server'

import { User } from '@prisma/client'
import jwt from 'jsonwebtoken'

import { FETCH_USER_LIMIT } from '@/constants'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionResponse, GetUserResult, UserSearchParams, UserSearchResult } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getCurrentUser = async (): Promise<ActionResponse<User>> => {
  const session = await auth()
  const userId = session?.user?.id

  if (!userId) {
    return createErrorResponse('ユーザーが見つかりませんでした', 404)
  }

  try {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    })

    if (!user) {
      return createErrorResponse('ユーザーが見つかりませんでした', 404)
    }

    return createSuccessResponse(user)
  } catch (error) {
    console.error('[ERROR] getCurrentUser >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getUsers = async ({ searchParams }: UserSearchParams): Promise<ActionResponse<UserSearchResult>> => {
  const { gender, age, job, requireMatching, keyword, prefectureCode, cityCode, page } = searchParams

  const skip = page ? (page - 1) * FETCH_USER_LIMIT : undefined // 指定した件数ごとにページネーションする

  const query = {
    where: {
      gender: gender ? gender : undefined,
      job: job ? job : undefined,
      age: age ? age : undefined,
      requireMatching: requireMatching ? requireMatching : undefined,
      activeAreas: {
        some: {
          prefectureCode: prefectureCode ? prefectureCode : undefined,
          cityCode: cityCode ? cityCode : undefined,
        },
      },
      OR: [
        { name: { contains: keyword || '' } },
        { profile: { contains: keyword || '' } },
        { company: { contains: keyword || '' } },
        { position: { contains: keyword || '' } },
      ],
    },
  }

  try {
    const count = await prisma.user.count({ ...query })

    const users = await prisma.user.findMany({
      ...query,
      take: FETCH_USER_LIMIT, // 1ページに表示する件数の指定
      skip, // 何件目から取得するかの指定
      include: {
        activeAreas: true,
      },
    })

    if (!users.length) {
      return createErrorResponse('該当するイベントはありません', 404)
    }

    const result = {
      count,
      users,
    }

    return createSuccessResponse(result)
  } catch (error) {
    console.error('[ERROR] getUsers >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getUserByEmail = async (email: string): Promise<ActionResponse<User>> => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    })

    if (!user) {
      return createErrorResponse('ユーザーが見つかりませんでした', 404)
    }

    return createSuccessResponse(user)
  } catch (error) {
    console.error('[ERROR] getUserByEmail >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getUserById = async (id: string): Promise<ActionResponse<GetUserResult>> => {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        activeAreas: true,
      },
    })

    if (!user) {
      return createErrorResponse('ユーザーが見つかりませんでした', 404)
    }

    return createSuccessResponse(user)
  } catch (error) {
    console.error('[ERROR] getUserById >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getUserByToken = async (token: string): Promise<ActionResponse<User>> => {
  try {
    const now = new Date()

    const activateToken = await prisma.activateToken.findFirst({
      where: {
        token,
      },
      include: {
        user: true,
      },
    })

    // パラメーターのtokenが存在しないケース
    if (!activateToken) {
      return createErrorResponse('トークンが見つかりませんでした', 404)
    }

    // トークンの有効期限が切れているケース
    if (activateToken.expiredAt <= now) {
      return createErrorResponse('トークンの有効期限が切れています', 400)
    }

    // Tips: tokenをdecodeして、payloadに含まれている email の値を取得する ★重要!!API側のsecretと同じ値を指定する
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { email: string }

    // ユーザーのメールアドレスが一致しないケース
    if (decoded.email !== activateToken.user.email) {
      return createErrorResponse('トークンが一致しませんでした', 400)
    }

    return createSuccessResponse(activateToken.user)
  } catch (error) {
    console.error('[ERROR] getUserByToken >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getUsersByTake = async (take: number = 12): Promise<ActionResponse<GetUserResult[]>> => {
  try {
    // Tips: ランダムにユーザーを取得するテクニック
    const userCount = await prisma.user.count()
    const skip = Math.floor(Math.random() * userCount)

    const users = await prisma.user.findMany({
      take,
      skip,
      include: {
        activeAreas: true,
      },
    })

    if (!users) {
      return createErrorResponse('ユーザーが見つかりませんでした', 404)
    }

    return createSuccessResponse(users)
  } catch (error) {
    console.error('[ERROR] getUsersByTake >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getAllUserIds = async (): Promise<{ id: string }[] | null> => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
      },
    })

    return users
  } catch {
    return null
  }
}
