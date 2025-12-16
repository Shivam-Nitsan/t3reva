const ContentBoxBlock = ({ title, text, link, icon }) => {
  if (!title && !text && !link && !icon) return null
  return (
    <div className="block block-content-box">
      {icon && icon.src && (
        <div className="block-content-box__icon">
          <img src={icon.src} alt={icon.alt || title || 'icon'} />
        </div>
      )}
      {title && <strong>{title}</strong>}
      {text && <div dangerouslySetInnerHTML={{ __html: text }} />}
      {link && (
        <div>
          <a href={link.href || '#'} target={link.target || '_self'} rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}>
            {link.label || 'View'}
          </a>
        </div>
      )}
    </div>
  )
}

export default ContentBoxBlock

