const GalleryBlock = ({ images = [] }) => {
  if (!images.length) return null
  return (
    <div className="block block-gallery">
      {images.map((img, idx) => (
        <figure key={idx}>
          <img src={img.src} alt={img.alt || `image-${idx}`} />
        </figure>
      ))}
    </div>
  )
}

export default GalleryBlock

