import React from 'react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export const PriceDetails = () => {
  return (
    <>
    <Card className="w-[26rem] h-full rounded-[0.75rem] border border-border shadow-none">
      <CardContent className="space-y-10">
        
        {/* Row 1 */}
        <div className="flex justify-between items-center">
          <p className="text-base font-normal"># Assets Included</p>
          <p className="text-base font-bold">50</p>
        </div>

        {/* Row 2 */}
        <div className="flex justify-between items-center">
          <p className="text-base font-normal">Last Rebalanced</p>
          <p className="text-base font-bold">ICP, POL, WLD</p>
        </div>

        {/* Row 3 */}
        <div className="flex justify-between items-center">
          <p className="text-base font-normal">Top 3 Assets by Weight</p>
          <p className="text-base font-bold">5</p>
        </div>

        {/* Row 4 */}
        <div className="flex justify-between items-center">
          <p className="text-base font-normal">All–Time % Change</p>
          <p className="text-base font-bold">30</p>
        </div>

        {/* Row 5 (special layout like the screenshot) */}
        <div className="flex justify-between items-center">
          <p className="text-base font-normal">174.80%</p>
          <p className="text-base font-bold">75</p>
        </div>
      </CardContent>

      <CardFooter className="mt-5">
        <Button className="w-full rounded-lg bg-foreground text-background hover:bg-foreground/90 p-3 text-base font-normal cursor-pointer ">
          See All Details
        </Button>
      </CardFooter>
    </Card>
    </>
  )
}

export default PriceDetails
