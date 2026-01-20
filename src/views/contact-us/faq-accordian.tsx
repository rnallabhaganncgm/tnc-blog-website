import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { ChevronDownIcon } from "lucide-react"
import { FiArrowUpRight } from "react-icons/fi"

export function FaqAccordion() {
  return (
    <>
      <div
        className="
          w-full
          max-w-full sm:max-w-2xl lg:max-w-xl
          mx-auto
          bg-[#068482]
          px-4 sm:px-6 lg:px-8
          pt-6 sm:pt-8 lg:pt-9
          h-fit
          shadow-[-16px_16px_0_0_rgba(0,0,0,0.08)]
        "
      >
        <Accordion
          type="single"
          collapsible
          className="w-full text-[#FAFAFA]"
          defaultValue="item-1"
        >
          <AccordionItem value="item-1">
            <AccordionTrigger
              icon={<ChevronDownIcon size={20} className="text-[#FAFAFA]" />}
              className="text-base sm:text-lg font-semibold text-left"
            >
              What is cryptocurrency and how does it work?
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 font-normal text-sm sm:text-base">
              <p>
                We offer a 15-day return window for a full refund or exchange on
                unused items. Returns must include original packaging and proof
                of purchase for processing.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger
              icon={<ChevronDownIcon size={20} className="text-[#FAFAFA]" />}
              className="text-base sm:text-lg font-semibold text-left"
            >
              Is investing in crypto safe and legal?
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 font-normal text-sm sm:text-base text-balance">
              <p>
                We offer a 15-day return window for a full refund or exchange on
                unused items. Returns must include original packaging and proof
                of purchase for processing.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger
              icon={<ChevronDownIcon size={20} className="text-[#FAFAFA]" />}
              className="text-base sm:text-lg font-semibold text-left"
            >
              Which are the most popular cryptocurrencies right now?
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 font-normal text-sm sm:text-base text-balance">
              <p>
                We offer a 15-day return window for a full refund or exchange on
                unused items. Returns must include original packaging and proof
                of purchase for processing.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger
              icon={<ChevronDownIcon size={20} className="text-[#FAFAFA]" />}
              className="text-base sm:text-lg font-semibold text-left"
            >
              How often is crypto news updated on this site?
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 font-normal text-sm sm:text-base text-balance">
              <p>
                We offer a 15-day return window for a full refund or exchange on
                unused items. Returns must include original packaging and proof
                of purchase for processing.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5" className="last:border-b">
            <AccordionTrigger
              icon={<ChevronDownIcon size={20} className="text-[#FAFAFA]" />}
              className="text-base sm:text-lg font-semibold text-left"
            >
              How do I contact customer support?
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 font-normal text-sm sm:text-base text-balance">
              <p>
                We offer a 15-day return window for a full refund or exchange on
                unused items. Returns must include original packaging and proof
                of purchase for processing.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Footer CTA */}
        <div
          className="
            flex
            flex-col sm:flex-row
            items-start sm:items-center
            w-full
            justify-end
            gap-4
            pt-8 sm:pt-10
            pb-8 sm:pb-11
          "
        >
          <span className="text-sm sm:text-base tracking-[0.01rem] text-[#FAFAFA] font-normal">
            My question is not here.
          </span>

          <Button
            variant="secondary"
            className="text-sm sm:text-[0.9375rem] text-[#1B242C] gap-1"
          >
            Connect Us
            <FiArrowUpRight size={22} />
          </Button>
        </div>
      </div>
    </>
  )
}
