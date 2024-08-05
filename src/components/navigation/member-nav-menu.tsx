'use client'

import { DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu'

export const MemberNavMenu = () => {
  return (
    <>
      <DropdownMenuLabel>Appearance</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem>ログイン</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem>Activity Bar</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem>Panel</DropdownMenuCheckboxItem>
    </>
  )
}
