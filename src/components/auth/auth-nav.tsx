'use client'

import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

import { logout } from '@/actions'
import { useLoginModalStore, useRegisterModalStore } from '@/stores'
import { Button } from '../ui/button'

interface AuthNavProps {
  isLogin: boolean
}

const AuthNav = ({ isLogin }: AuthNavProps) => {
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

  const handleModal = () => {
    loginModal.onOpen()
  }

  if (isLogin) {
    return (
      <div onClick={handleLogout} className="cursor-pointer">
        LogOut
      </div>
    )
  } else {
    return <div onClick={handleLogin}>Auth</div>
  }
}

export default AuthNav
