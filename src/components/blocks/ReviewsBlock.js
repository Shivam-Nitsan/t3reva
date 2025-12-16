const ReviewsBlock = ({ reviews = [] }) => {
  if (!reviews.length) return null
  return (
    <div className="block block-reviews">
      {reviews.map((r, idx) => (
        <div key={idx} className="block-reviews__item">
          <div className="block-reviews__name">{r.reviewName}</div>
          {r.reviewDesignation && (
            <div className="block-reviews__designation">{r.reviewDesignation}</div>
          )}
          {r.reviewStar !== undefined && (
            <div className="block-reviews__stars">⭐ {r.reviewStar}</div>
          )}
          {r.reviewTitle && <strong>{r.reviewTitle}</strong>}
          {r.reviewText && <p>{r.reviewText}</p>}
        </div>
      ))}
    </div>
  )
}

export default ReviewsBlock

