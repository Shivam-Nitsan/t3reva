const IconBoxBlock = ({ title, text, icon, link }) => {
  if (!title && !text && !icon && !link) return null
  return (
    <div className="block block-icon-box">
      {icon?.src && (
        <div className="block-icon-box__icon">
          <img src={icon.src} alt={icon.alt || title || 'icon'} />
        </div>
      )}
      {title && <h4>{title}</h4>}
      {text && <div dangerouslySetInnerHTML={{ __html: text }} />}
      {link?.href && (
        <a
          href={link.href}
          target={link.target || '_self'}
          rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
          className="block-icon-box__link"
        >
          {link.label || 'View'}
        </a>
      )}
    </div>
  )
}

export default IconBoxBlock

