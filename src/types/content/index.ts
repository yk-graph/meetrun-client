import { Content, Gym, GymStation, Program } from '@prisma/client'

import { GymIndexResponse, ProgramIndexResponse } from '@/types'

export type ContentIndexSearchParams = {
  companyCode?: string
  lineCode?: string
  stationCode?: string
  category?: string
  keyword?: string
  page?: string
  take?: string
  order?: 'desc' | 'asc'
}

export type ContentIndexResponse = Content & {
  gym: GymIndexResponse
  program: ProgramIndexResponse
}

export type ContentResponse = Content & {
  gym: Gym & {
    stations: GymStation[]
  }
  program: Program
}
