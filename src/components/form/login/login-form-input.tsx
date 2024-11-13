'use client'

import { FormInputContainer } from '@/components/container'
import { PasswordInput, TextInput } from '@/components/input'

export const LoginFormInput = () => {
  return (
    <FormInputContainer>
      <TextInput name="email" label="email" type="email" placeholder="example@sample.com" />
      <PasswordInput name="password" label="password" />
    </FormInputContainer>
  )
}
