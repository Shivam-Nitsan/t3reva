const ButtonsBlock = ({ buttons = [] }) => {
  if (!buttons.length) return null
  return (
    <div className="block block-buttons">
      {buttons.map((btn, idx) => (
        <a
          key={idx}
          href={btn.href || '#'}
          target={btn.target || '_self'}
          rel={btn.target === '_blank' ? 'noopener noreferrer' : undefined}
          className="btn"
        >
          {btn.label || 'Button'}
        </a>
      ))}
    </div>
  )
}

export default ButtonsBlock

