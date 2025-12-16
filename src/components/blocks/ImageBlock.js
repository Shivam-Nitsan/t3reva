const ImageBlock = ({ images = [], header }) => {
  if (!images.length) return null
  return (
    <section className="block block-images">
      {header && <h3>{header}</h3>}
      <div className="block-images__grid">
        {images.map((img, idx) => (
          <figure key={idx}>
            <img src={img.src} alt={img.alt || header || `image-${idx}`} />
          </figure>
        ))}
      </div>
    </section>
  )
}

export default ImageBlock

