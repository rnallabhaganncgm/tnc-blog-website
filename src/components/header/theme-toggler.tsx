'use client'

import { useState, useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { useTheme } from 'next-themes'
import clsx from 'clsx'

export const ThemeToggler = () => {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [checked, setChecked] = useState<boolean>(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    setChecked(theme === 'dark')
  }, [theme, mounted])

  if (!mounted) return null

  const handleToggle = (checked: boolean) => {
    setChecked(checked)
    setTheme(checked ? 'dark' : 'light')
  }

  return (
    <div>
      <div
        className={clsx(
          'relative inline-grid h-10 items-center text-sm font-medium transition-all duration-300',
          checked ? 'w-20 grid-cols-[0.5fr_1.5fr]' : 'w-24 grid-cols-[0.5fr_1.5fr]'
        )}
      >
        {/* Switch core */}
        <Switch
          checked={checked}
          onCheckedChange={handleToggle}
          className={clsx(
            'peer absolute inset-0 h-[inherit] rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
            'data-[state=checked]:bg-input/50 data-[state=unchecked]:bg-input/50',
            checked ? 'w-20 p-[0.09rem]' : 'w-24',
            `[&_span]:!bg-background [&_span]:rounded-full [&_span]:h-full [&_span]:w-10 
             [&_span]:flex [&_span]:items-center [&_span]:justify-center 
             [&_span]:transition-transform [&_span]:duration-300 [&_span]:ease-[cubic-bezier(0.16,1,0.3,1)]
             [&_span]:data-[state=checked]:translate-x-12 [&_span]:data-[state=checked]:rtl:-translate-x-12`
          )}
          aria-label='Switch with icon indicators'
        />

        {/* Sun icon / Dark text */}
        <span
          className='peer-data-[state=checked]:text-muted-foreground/70 pointer-events-none relative ml-3 flex min-w-10 items-center text-center transition-all duration-300'
        >
          {checked ? (
            <span className="text-[0.6rem] font-semibold text-foreground transition-opacity duration-300 ease-in-out">
              Dark
            </span>
          ) : (
            <Sun className='size-5 text-foreground transition-colors duration-300' aria-hidden='true' />
          )}
        </span>

        {/* Moon icon / Light text */}
        <span
          className={clsx(
            'peer-data-[state=unchecked]:text-muted-foreground/70 pointer-events-none relative flex min-w-10 items-center text-center transition-all duration-300',
            checked ? 'ms-2 ' : 'ms-0.25'
          )}
        >
          {checked ? (
            <Moon className='size-5 text-foreground transition-colors duration-300' aria-hidden='true' />
          ) : (
            <span className="text-[0.6rem] font-semibold text-foreground transition-opacity duration-300 ease-in-out">
              Light
            </span>
          )}
        </span>
      </div>
    </div>
  )
}
