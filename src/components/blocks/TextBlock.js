const TextBlock = ({ header, subheader, html }) => {
  if (!header && !subheader && !html) return null
  return (
    <section className="block block-text">
      {header && <h2>{header}</h2>}
      {subheader && <h3>{subheader}</h3>}
      {html && <div dangerouslySetInnerHTML={{ __html: html }} />}
    </section>
  )
}

export default TextBlock

