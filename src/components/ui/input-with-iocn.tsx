'use client'

import { useId, ReactNode } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import clsx from 'clsx'

interface InputWithIconProps {
  label?: string
  type?: string
  placeholder?: string
  icon?: ReactNode
  iconPosition?: 'start' | 'end'
  inputClassName?: string
  iconWrapperClassName?: string
  labelClassName?: string
}

export const InputWithIcon = ({
  label,
  type = 'text',
  placeholder = '',
  icon,
  iconPosition = 'end',
  inputClassName = '',
  iconWrapperClassName = '',
  labelClassName = '',
}: InputWithIconProps) => {
  const id = useId()

  return (
    <div className="w-full max-w-xs space-y-2">
      {label && (
        <Label htmlFor={id} className={clsx(labelClassName)}>
          {label}
        </Label>
      )}

      <div className="relative flex items-center">
        {/* Input */}
        <Input
          id={id}
          type={type}
          placeholder={placeholder}
          className={clsx(
            'peer',
            iconPosition === 'end' ? 'pr-9' : 'pl-9',
            inputClassName
          )}
        />

        {/* Icon */}
        {icon && (
          <div
            className={clsx(
              'pointer-events-none absolute inset-y-0 flex items-center justify-center peer-disabled:opacity-50 text-muted-foreground',
              iconPosition === 'end' ? 'right-0 pr-3' : 'left-0 pl-3',
              iconWrapperClassName
            )}
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}
