import * as z from 'zod'

import { eventDateSchema } from './event-date'

export const EventSchema = z.object({
  eventData: z.array(eventDateSchema),
})

export type EventSchemaType = z.infer<typeof EventSchema>
