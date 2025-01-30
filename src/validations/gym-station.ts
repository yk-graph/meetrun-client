import * as z from 'zod'

export const GymStationSchema = z.object({
  companyCode: z.string(),
  lineCode: z.string(),
  stationCode: z.string(),
})

export type GymStationSchemaType = z.infer<typeof GymStationSchema>
