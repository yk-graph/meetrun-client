'use client'

import { useCallback, useState } from 'react'

import { Input } from '@/components/ui/input'

interface TextInputProps {
  input: string
  setInput: (input: string) => void
  placeholder: string
  minLength: number
  maxLength: number
  prefix?: string
}

const TextInput = ({ input, setInput, placeholder, minLength, maxLength, prefix }: TextInputProps) => {
  const [errorMessage, setErrorMessage] = useState('')

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value)
  }

  const handleCheckInput = () => {
    if (input.length === 0) {
      setErrorMessage('入力必須です')
    } else if (isInvalid()) {
      setErrorMessage('入力文字数が不正です')
    } else {
      setErrorMessage('')
    }
  }

  const isInvalid = useCallback(() => {
    return input.length < minLength || input.length > maxLength
  }, [errorMessage, input, minLength, maxLength])

  return (
    <div className="flex flex-col gap-1 w-80">
      <div className="flex items-center gap-4 w-full">
        {prefix && <span>{prefix}</span>}
        <Input
          value={input}
          onChange={(e) => handleChangeInput(e)}
          placeholder={placeholder}
          minLength={minLength}
          maxLength={maxLength}
          onBlur={handleCheckInput}
        />
      </div>
      {errorMessage && <p className="text-red-500 text-xs">{errorMessage}</p>}
    </div>
  )
}

export default TextInput
