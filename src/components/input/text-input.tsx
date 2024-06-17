'use client'

import { useCallback, useState } from 'react'

import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface TextInputProps {
  input: string | undefined
  setInput: (input: string | undefined) => void
  placeholder: string | undefined
  minLength: number
  maxLength: number
  prefix?: string
  disabled?: boolean
  className?: string
}

const TextInput = ({
  input,
  setInput,
  placeholder,
  minLength,
  maxLength,
  prefix,
  disabled = false,
  className,
}: TextInputProps) => {
  const [errorMessage, setErrorMessage] = useState('')

  const handleChangeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInput(event.target.value)

    if (errorMessage) {
      setErrorMessage('')
    }
  }

  const handleBlurValidation = () => {
    if (!input) {
      setErrorMessage('入力必須です')
    } else if (isInvalid()) {
      setErrorMessage('入力文字数が不正です')
    } else {
      setErrorMessage('')
    }
  }

  const isInvalid = useCallback(() => {
    return input && (input.length < minLength || input.length > maxLength)
  }, [errorMessage, input, minLength, maxLength])

  return (
    <div className={cn(className, 'flex flex-col gap-1')}>
      <div className="flex items-center gap-4 w-full">
        {prefix && <span>{prefix}</span>}
        <Input
          value={input}
          onChange={(event) => handleChangeInput(event)}
          placeholder={placeholder}
          minLength={minLength}
          maxLength={maxLength}
          disabled={disabled}
          onBlur={handleBlurValidation}
        />
      </div>
      {errorMessage && <p className="text-red-500 text-xs">{errorMessage}</p>}
    </div>
  )
}

export default TextInput
