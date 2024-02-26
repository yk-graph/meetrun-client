'use server'

import { signOut } from '@/lib/auth'

const logout = async () => {
  await signOut({
    redirect: false,
  })
}

export default logout
