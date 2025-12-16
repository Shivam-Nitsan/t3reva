const PhotoGroupBlock = ({ images = [] }) => {
  if (!images.length) return null
  return (
    <div className="block block-photo-group">
      {images.map((img, idx) => (
        <figure key={idx}>
          <img src={img.src} alt={img.alt || `photo-${idx}`} />
        </figure>
      ))}
    </div>
  )
}

export default PhotoGroupBlock

