const FeaturedBoxesBlock = ({ image, text }) => {
  if (!image && !text) return null
  return (
    <div className="block block-featured-box">
      {image?.src && (
        <div className="block-featured-box__image">
          <img src={image.src} alt={image.alt || 'feature'} />
        </div>
      )}
      {text && <div dangerouslySetInnerHTML={{ __html: text }} />}
    </div>
  )
}

export default FeaturedBoxesBlock

