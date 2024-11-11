'use client'

import { FormInputContainer } from '@/components/container'
import { TextInput } from '@/components/input'

export const RegisterFormInput = () => {
  return (
    <FormInputContainer>
      <TextInput name="email" label="email" type="email" placeholder="example@sample.com" />
    </FormInputContainer>
  )
}
