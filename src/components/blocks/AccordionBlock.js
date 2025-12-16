const AccordionBlock = ({ items = [] }) => {
  if (!items.length) return null
  return (
    <div className="block block-accordion">
      {items.map((item, idx) => (
        <details key={idx} open={idx === 0}>
          <summary>{item.title || `Item ${idx + 1}`}</summary>
          <div>{item.content}</div>
        </details>
      ))}
    </div>
  )
}

export default AccordionBlock

