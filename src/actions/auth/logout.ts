'use server'

import { signOut } from '@/lib/auth'

const logout = async (): Promise<void> => {
  await signOut({
    redirect: false,
  })
}

export default logout
