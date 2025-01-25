import { logout } from '@/actions'
import { Button } from '@/components/ui/button'

export const Logout = () => {
  return (
    <form action={logout}>
      <Button>Logout</Button>
    </form>
  )
}
