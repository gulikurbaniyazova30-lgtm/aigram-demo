import { Fragment } from 'react'

/**
 * В словаре выделение задаётся как **текст** — так копирайтинг остаётся
 * читаемым и не тянет за собой разметку. Здесь оно превращается в <strong>.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index}>{part}</strong>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  )
}
