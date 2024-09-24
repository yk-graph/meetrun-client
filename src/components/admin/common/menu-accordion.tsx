import { ReactNode } from 'react'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

interface MenuAccordionProps {
  children: ReactNode
}

export const MenuAccordion = ({ children }: MenuAccordionProps) => {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="searchTerm">
        <AccordionTrigger>絞り込み条件</AccordionTrigger>
        <AccordionContent>{children}</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
