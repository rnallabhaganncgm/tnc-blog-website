'use client'

import { SearchIcon } from 'lucide-react'
import { InputWithIcon } from '@/components/ui/input-with-iocn'

export const SearchBar = () => {
  return (
    <div className="w-full max-w-lg">
      <InputWithIcon
        type="text"
        placeholder="Search articles, news, or coins..."
        icon={<SearchIcon className="w-4 h-4 text-muted-foreground" />} 
        iconPosition="end"
        inputClassName="bg-card border border-border rounded-md text-sm placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
        iconWrapperClassName="text-foreground"
      />
    </div>
  )
}
