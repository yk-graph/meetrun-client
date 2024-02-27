'use client'

import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import type { Session } from 'next-auth'

import { logout } from '@/actions'
import { useLoginModalStore, useRegisterModalStore } from '@/stores'

interface AuthNavigationProps {
  session: Session | null
}

const AuthNavigation = ({ session }: AuthNavigationProps) => {
  const router = useRouter()
  const loginModal = useLoginModalStore()
  const registerModal = useRegisterModalStore()

  const handleLogin = () => {
    if (registerModal.isOpen) {
      registerModal.onClose()
    }

    loginModal.onOpen()
  }

  const handleLogout = async () => {
    await logout()
      .then(() => {
        toast.success('ログアウトしました')
        router.refresh()
      })
      .catch(() => {
        toast.error('ログアウトに失敗しました。時間をおいて再度お試しください。')
      })
  }

  if (session) {
    return (
      <>
        <div>{session.user.name}</div>
        <div onClick={handleLogout}>LogOut</div>
      </>
    )
  } else {
    return <div onClick={handleLogin}>Auth</div>
  }
}

export default AuthNavigation
