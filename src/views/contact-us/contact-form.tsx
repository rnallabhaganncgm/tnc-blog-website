"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactFormCard() {
  return (
    <Card className="w-full max-w-lg mx-auto rounded-none shadow-[-16px_16px_0_0_rgba(0,0,0,0.08)]">
      <CardHeader className="pb-2">
        <CardTitle className="text-3xl font-medium">
          Get in touch with us
        </CardTitle>
        <div className="w-60 h-1 bg-cyan-500 mt-3 rounded" />
      </CardHeader>

      <CardContent className="pt-6">
        <form className="flex flex-col gap-7">

          {/* Fullname */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="fullname" className="text-lg font-medium">
              Fullname*
            </Label>
            <Input
              id="fullname"
              type="text"
              placeholder="e.g., Meenalakshmi G"
              className="text-base"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className="text-lg font-medium">
              Email*
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="e.g., meenalakshmi@email.com"
              className="text-base"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="message" className="text-lg font-medium">
              Your message
            </Label>
            <Textarea
              id="message"
              placeholder="Your message"
              rows={4}
              className="text-base resize-none"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full h-12 text-lg bg-black text-white rounded-none"
          >
            Submit
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
