const RotatorBlock = ({ preText, rotatorTexts = [], postText }) => {
  if (!rotatorTexts.length && !preText && !postText) return null
  return (
    <p className="block block-rotator">
      {preText} <strong>{rotatorTexts.join(' / ')}</strong> {postText}
    </p>
  )
}

export default RotatorBlock

