import React from 'react'
import { ChartAreaGradient } from './area-chart'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  
} from '@/components/ui/card'

export const PriceCard = () => {
  return (
    <>
      <Card className="w-[42.25rem] h-[24rem] p-0 m-0 border-none shadow-none gap-0">
        <CardTitle className='text-4xl font-bold text-foreground mb-9'>Crypto Indices</CardTitle>
        <CardHeader className='p-0 m-0 mb-5'>
          <div className='flex space-x-2'>
            <h1 className='border border-border rounded-[var(--radius-2)] px-[1.25rem] py-[0.62rem] text-xs text-foreground'>GMMD</h1>
            <h1 className='border border-border rounded-[var(--radius-2)] px-[1.25rem] py-[0.62rem] text-xs text-foreground'>Mid Caps</h1>
          </div>
        </CardHeader>

        <CardContent className='p-0 m-0'>
          <div className='flex flex-col justify-start ml-4'>
            <h1 className='text-7xl text-foreground font-medium'>51.47</h1>
            <h1 className='text-xl text-destructive font-medium'>–0.28 (–0.54%)</h1>
          </div>
          
          <div className='h-[10rem]'>


            <ChartAreaGradient />

          </div>
        </CardContent>
      </Card>

    </>
  )
}


