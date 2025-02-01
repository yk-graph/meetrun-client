'usr client'

import * as React from 'react'
import { Eye, EyeOff } from 'lucide-react'

import { cn } from '@/lib/utils'

const Password = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    const [isHidden, setIsHidden] = React.useState(true)

    const handleToggleHidden = () => {
      setIsHidden((prev) => !prev)
    }

    return (
      <div className="relative w-full">
        <input
          type={isHidden ? 'password' : 'text'}
          className={cn(
            'flex h-10 w-full flex-1 rounded-md border border-input bg-background pl-3 pr-8 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            className,
          )}
          ref={ref}
          {...props}
        />
        {isHidden ? (
          <EyeOff
            className="absolute inset-y-0 right-2 h-10 stroke-stone-500 cursor-pointer"
            size={20}
            onClick={handleToggleHidden}
          />
        ) : (
          <Eye
            className="absolute inset-y-0 right-2 h-10 stroke-stone-500 cursor-pointer"
            size={20}
            onClick={handleToggleHidden}
          />
        )}
      </div>
    )
  },
)
Password.displayName = 'Password'

export { Password }
