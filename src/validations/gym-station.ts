import * as z from 'zod'

export const GymStationSchema = z.object({
  companyCode: z.string().min(1, '入力は必須です'),
  lineCode: z.string().min(1, '入力は必須です'),
  stationCode: z.string().min(1, '入力は必須です'),
})
