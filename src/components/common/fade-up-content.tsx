import React from 'react'

interface Props {
  paragraphs: string[]
}

export const FadeUpParagraphs = ({ paragraphs }: Props) => {
  return paragraphs.map((paragraph, index) => (
    <p key={index} className="animate-fade-in-up opacity-0" style={{ animationDelay: `${index * 0.8}s` }}>
      {paragraph}
    </p>
  ))
}
