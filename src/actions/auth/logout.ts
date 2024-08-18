'use server'

import { signOut } from '@/lib/auth'

export const logout = async (): Promise<void> => {
  await signOut({
    redirectTo: '/',
  })
}
