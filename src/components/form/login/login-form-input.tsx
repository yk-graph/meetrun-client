'use client'

import { FormInputContainer } from '@/components/container'
import { TextInput } from '@/components/input'

export const LoginFormInput = () => {
  return (
    <FormInputContainer>
      <TextInput name="email" label="email" type="email" placeholder="example@sample.com" />
      <TextInput name="password" label="password" type="password" />
    </FormInputContainer>
  )
}
